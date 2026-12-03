// هر جایی که کاربر با ?torob_clid=... وارد سایت شد، ۷ روز در کوکی نگه می‌داریم
export default defineNuxtRouteMiddleware((to) => {
  const clid = to.query.torob_clid

  if (typeof clid === 'string' && /^[A-Za-z0-9_-]{8,100}$/.test(clid)) {
    const cookie = useCookie('torob_clid', {
      maxAge: 60 * 60 * 24 * 7, // 7 روز طبق مستندات ترب
      path: '/',
      sameSite: 'lax',
    })
    cookie.value = clid
  }
})