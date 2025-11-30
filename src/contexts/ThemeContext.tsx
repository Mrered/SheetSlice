import React, { useEffect, useState } from 'react'

interface ThemeColor {
  color: string
  isDark?: boolean
}

/**
 * 主题提供器 - 管理页面背景色和iOS菜单栏颜色适配
 */
export const ThemeProvider: React.FC<{
  children: React.ReactNode
  defaultColor?: string
}> = ({ children, defaultColor = '#ffffff' }) => {
  const [themeColor, setThemeColor] = useState(defaultColor)

  // 更新主题颜色，自动更新页面底色和iOS状态栏
  const updateThemeColor = (theme: ThemeColor) => {
    const { color, isDark = false } = theme

    // 更新根元素背景色
    document.documentElement.style.backgroundColor = color
    document.body.style.backgroundColor = color

    // 更新meta theme-color标签
    let metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta')
      metaThemeColor.setAttribute('name', 'theme-color')
      document.head.appendChild(metaThemeColor)
    }
    metaThemeColor.setAttribute('content', color)

    // 更新iOS状态栏样式
    let metaStatusBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')
    if (!metaStatusBar) {
      metaStatusBar = document.createElement('meta')
      metaStatusBar.setAttribute('name', 'apple-mobile-web-app-status-bar-style')
      document.head.appendChild(metaStatusBar)
    }
    // black-translucent 让内容延伸到菜单栏下
    metaStatusBar.setAttribute('content', isDark ? 'black-translucent' : 'default')

    setThemeColor(color)
  }

  useEffect(() => {
    // 初始化时应用默认主题
    updateThemeColor({ color: defaultColor })
  }, [defaultColor])

  return (
    <ThemeContext.Provider value={{ themeColor, updateThemeColor }}>
      {children}
    </ThemeContext.Provider>
  )
}

interface ThemeContextType {
  themeColor: string
  updateThemeColor: (theme: ThemeColor) => void
}

export const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

/**
 * Hook: 使用主题颜色
 */
export const useTheme = () => {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
