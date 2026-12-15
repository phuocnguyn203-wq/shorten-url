const $ = (id) => document.getElementById(id)
const store = {
  get token() { return localStorage.getItem("token") },
  set token(v) { v ? localStorage.setItem("token", v) : localStorage.removeItem("token") },
  get email() { return localStorage.getItem("email") || "" },
  set email(v) { v ? localStorage.setItem("email", v) : localStorage.removeItem("email") },
}
const ICON = {
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>',
  alert: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>',
}
const shortUrl = (code) => `${location.origin}/${code}`
const announce = (t) => { $("announcer").textContent = ""; requestAnimationFrame(() => ($("announcer").textContent = t)) }

function showError(el, text) {
  el.hidden = !text
  el.innerHTML = text ? ICON.alert : ""
  if (text) el.append(document.createTextNode(text))
}

// Gọi API; khi token hết hạn (401) ở route cần đăng nhập thì tự đăng xuất.
async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" }
  if (auth && store.token) headers.Authorization = `Bearer ${store.token}`
  const res = await fetch(path, { method, headers, body: body && JSON.stringify(body) })
  const data = await res.json().catch(() => ({}))
  if (res.status === 401 && auth) { logout(); throw new Error("Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.") }
  if (!res.ok) throw new Error(messageFor(res.status, data))
  return data
}

function messageFor(status, data) {
  if (status === 400) {
    if (data.originalUrl) return "Link không hợp lệ. Hãy kiểm tra lại địa chỉ, ví dụ: example.com/trang"
    if (data.email) return "Email không hợp lệ."
    if (data.password) return "Mật khẩu cần từ 7 đến 128 ký tự."
  }
  if (status === 409) return "Email này đã có tài khoản. Hãy chuyển sang Đăng nhập."
  if (status === 401) return "Email hoặc mật khẩu không đúng."
  if (status === 429) return data.message
  return "Có lỗi xảy ra. Hãy thử lại sau ít phút."
}

// Thiếu http(s):// thì tự thêm https://
function normalizeUrl(raw) {
  const v = raw.trim()
  if (!v) return v
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : "https://" + v
}

// ---------- Đăng nhập / đăng ký ----------
let mode = "login"
function setMode(next, focusTab = false) {
  mode = next
  const isLogin = mode === "login"
  for (const [tab, on] of [[$("tab-login"), isLogin], [$("tab-register"), !isLogin]]) {
    tab.setAttribute("aria-selected", on); tab.tabIndex = on ? 0 : -1
    if (on && focusTab) tab.focus()
  }
  $("auth-form").setAttribute("aria-labelledby", isLogin ? "tab-login" : "tab-register")
  $("auth-title").textContent = isLogin ? "Chào mừng trở lại" : "Tạo tài khoản"
  $("auth-lede").textContent = isLogin ? "Đăng nhập để rút gọn và quản lý link của bạn." : "Chỉ cần email và mật khẩu."
  $("auth-submit").textContent = isLogin ? "Đăng nhập" : "Tạo tài khoản"
  $("password").autocomplete = isLogin ? "current-password" : "new-password"
  $("pw-note").hidden = isLogin
  showError($("auth-error"), "")
}
$("tab-login").onclick = () => setMode("login")
$("tab-register").onclick = () => setMode("register")
document.querySelector(".seg").addEventListener("keydown", (e) => {
  if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
    e.preventDefault(); setMode(mode === "login" ? "register" : "login", true)
  }
})
$("reveal").onclick = () => {
  const show = $("password").type === "password"
  $("password").type = show ? "text" : "password"
  $("reveal").textContent = show ? "Ẩn" : "Hiện"
  $("reveal").setAttribute("aria-pressed", show)
}

$("auth-form").onsubmit = async (e) => {
  e.preventDefault()
  const email = $("email").value.trim(), password = $("password").value
  const btn = $("auth-submit"), label = btn.textContent
  btn.disabled = true; btn.textContent = "Đang xử lý…"; showError($("auth-error"), "")
  try {
    if (mode === "register") await api("/users/register", { method: "POST", body: { email, password }, auth: false })
    const { token } = await api("/users/login", { method: "POST", body: { email, password }, auth: false })
    store.token = token; store.email = email
    $("password").value = ""
    render()
  } catch (err) {
    showError($("auth-error"), err.message)
  } finally {
    btn.disabled = false; btn.textContent = label
  }
}

function logout() { store.token = null; store.email = null; render() }
$("logout").onclick = logout

// ---------- Sao chép ----------
const timers = new WeakMap()
async function copyWith(btn, text, { idle, done }) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    announce("Không sao chép được. Hãy chọn link và sao chép thủ công.")
    return false
  }
  btn.dataset.state = "done"; btn.innerHTML = done
  announce("Đã sao chép " + text)
  clearTimeout(timers.get(btn))
  timers.set(btn, setTimeout(() => { btn.dataset.state = ""; btn.innerHTML = idle }, 2000))
  return true
}
const BIG = { idle: ICON.copy + "Sao chép", done: ICON.check + "Đã sao chép" }

// ---------- Rút gọn ----------
let freshCode = null
$("shorten-form").onsubmit = async (e) => {
  e.preventDefault()
  const input = $("url"), btn = $("shorten-submit")
  const originalUrl = normalizeUrl(input.value)
  input.removeAttribute("aria-invalid"); showError($("shorten-error"), "")
  if (!originalUrl) { input.setAttribute("aria-invalid", "true"); showError($("shorten-error"), "Hãy dán một link vào ô trên."); input.focus(); return }
  btn.disabled = true; btn.textContent = "Đang rút gọn…"
  try {
    const { code } = await api("/", { method: "POST", body: { originalUrl } })
    const link = shortUrl(code)
    const a = $("result-link")
    a.href = link
    a.innerHTML = `<span class="host"></span><span class="code"></span>`
    a.querySelector(".host").textContent = location.host + "/"
    a.querySelector(".code").textContent = code
    $("result-from").textContent = "→ " + originalUrl
    const box = $("result"); box.hidden = false
    box.classList.remove("enter"); void box.offsetWidth; box.classList.add("enter")
    const ok = await copyWith($("result-copy"), link, BIG)
    $("result-label").textContent = ok ? "Link mới đã được sao chép" : "Link mới đã sẵn sàng"
    input.value = ""
    freshCode = code
    loadLinks()
  } catch (err) {
    input.setAttribute("aria-invalid", "true")
    showError($("shorten-error"), err.message)
  } finally {
    btn.disabled = false; btn.textContent = "Rút gọn"
  }
}
$("result-copy").innerHTML = BIG.idle
$("result-copy").onclick = () => copyWith($("result-copy"), $("result-link").href, BIG)

// ---------- Danh sách ----------
const rtf = new Intl.RelativeTimeFormat("vi", { numeric: "auto" })
function ago(iso) {
  const s = (new Date(iso) - Date.now()) / 1000
  for (const [unit, sec] of [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]]) {
    if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), unit)
  }
  return "vừa xong"
}
function splitDest(url) {
  try {
    const u = new URL(url)
    return [u.host.replace(/^www\./, ""), (u.pathname === "/" ? "" : u.pathname) + u.search]
  } catch { return [url, ""] }
}

let all = []
function item(u) {
  const li = document.createElement("li")
  const link = shortUrl(u.code)
  const [host, rest] = splitDest(u.originalUrl)
  li.innerHTML = `
    <div class="l-main"><a class="l-code" target="_blank" rel="noopener"></a><span class="l-dest"><b></b><span></span></span></div>
    <span class="l-clicks"><strong></strong> lượt</span>
    <time class="l-time"></time>
    <button class="icon-btn" type="button"></button>`
  const a = li.querySelector(".l-code"); a.href = link; a.textContent = "/" + u.code
  const dest = li.querySelector(".l-dest"); dest.title = u.originalUrl
  dest.querySelector("b").textContent = host; dest.querySelector("span").textContent = rest
  li.querySelector("strong").textContent = u.click.toLocaleString("vi-VN")
  const t = li.querySelector("time"); t.dateTime = u.createdAt; t.textContent = ago(u.createdAt)
  t.title = new Date(u.createdAt).toLocaleString("vi-VN")
  const btn = li.querySelector("button")
  const icons = { idle: ICON.copy, done: ICON.check }
  btn.innerHTML = icons.idle
  btn.setAttribute("aria-label", `Sao chép link /${u.code}`)
  btn.onclick = () => copyWith(btn, link, icons)
  if (u.code === freshCode) li.classList.add("fresh")
  return li
}

function paint() {
  const q = $("filter").value.trim().toLowerCase()
  const shown = q ? all.filter((u) => (u.code + " " + u.originalUrl).toLowerCase().includes(q)) : all
  $("links").replaceChildren(...shown.map(item))
  $("empty").hidden = all.length > 0
  $("no-match").hidden = !(all.length && !shown.length)
  $("filter").hidden = all.length < 2
  document.querySelector(".cols").hidden = !shown.length
  $("count").textContent = all.length ? String(all.length) : ""
  freshCode = null
}
$("filter").oninput = paint

async function loadLinks() {
  const ul = $("links")
  if (!all.length) ul.innerHTML = '<li aria-hidden="true"><div class="l-main"><div class="skel" style="width:30%"></div><div class="skel" style="width:60%;margin-top:10px"></div></div><div class="skel"></div><div class="skel"></div><span></span></li>'.repeat(3)
  showError($("list-error"), "")
  try {
    const { urls } = await api("/me/urls")
    all = urls.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    paint()
  } catch (err) {
    ul.replaceChildren()
    showError($("list-error"), err.message)
  }
}

// Phím tắt "/" để nhảy vào ô nhập link
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !$("app").hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault(); $("url").focus()
  }
})

// ---------- Sáng / tối ----------
const root = document.documentElement
function labelTheme() {
  $("theme").setAttribute("aria-label", root.dataset.theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối")
}
$("theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"
  localStorage.setItem("theme", root.dataset.theme)
  labelTheme()
}
labelTheme()

// ---------- Hiển thị ----------
function render() {
  const loggedIn = Boolean(store.token)
  $("auth").hidden = loggedIn
  $("app").hidden = !loggedIn
  $("who").hidden = !loggedIn
  $("who-email").textContent = store.email
  if (loggedIn) { all = []; $("filter").value = ""; $("result").hidden = true; loadLinks(); $("url").focus() }
  else { setMode("login"); $("email").focus() }
}
render()
