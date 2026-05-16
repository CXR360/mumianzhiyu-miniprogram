// pages/login/login.js
Page({
  data: {
    stuId: '',
    pwd: ''
  },

  // 输入学号
  onStuIdInput(e) {
    console.log('学号输入值：', e.detail.value)
    this.setData({
      stuId: e.detail.value
    })
  },

  // 输入密码
  onPwdInput(e) {
    console.log('密码输入值：', e.detail.value)
    this.setData({
      pwd: e.detail.value
    })
  },

  // 登录按钮
  handleLogin() {
    const { stuId, pwd } = this.data
    console.log('当前 data 里的学号：', stuId)
    console.log('当前 data 里的密码：', pwd)

    // 简单判断不为空
    if (!stuId || !pwd) {
      wx.showToast({
        title: '请输入学号和密码',
        icon: 'none'
      })
      return
    }

    // 正确跳转方式（必须先跳首页，才能进 tabBar）
    wx.switchTab({
      url: '/pages/home/home',
      success: () => {
        console.log('✅ 登录跳转成功')
      },
      fail: (err) => {
        console.error('❌ 跳转失败', err)
        wx.showToast({
          title: '跳转失败：' + err.errMsg,
          icon: 'none'
        })
      }
    })
  },

  // 游客访问
  handleGuest() {
    wx.switchTab({
      url: '/pages/home/home',
      success: () => {
        console.log('✅ 游客跳转成功')
      },
      fail: (err) => {
        console.error('❌ 游客跳转失败', err)
      }
    })
  }
})