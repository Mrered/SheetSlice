/**
 * PWA服务工作线程注册和更新管理
 */
export const registerServiceWorker = () => {
  // 检查浏览器是否支持 Service Worker
  if (!('serviceWorker' in navigator)) {
    console.warn('[PWA] 浏览器不支持 Service Worker')
    return
  }

  // 延迟注册 Service Worker 以提高应用启动性能
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js')
        console.log('[PWA] Service Worker 已注册', registration)
      } catch (error) {
        console.error('[PWA] Service Worker 注册失败:', error)
      }
    })
  }
}

/**
 * 检查PWA是否在独立应用模式下运行
 */
export const isStandaloneApp = (): boolean => {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true
  )
}

/**
 * 检查是否在iOS上运行
 */
export const isIOS = (): boolean => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) &&
    !(window as any).MSStream
}

/**
 * 检查是否在Android上运行
 */
export const isAndroid = (): boolean => {
  return /Android/.test(navigator.userAgent)
}
