// pages/home/home.js
Page({
  data: {
    inputValue: '',
    guessList: [
      { title: "最新学科竞赛", desc: "比赛报名时间、截止日期" },
      { title: "体测时间", desc: "大学体测安排与注意事项" },
      { title: "校园地图", desc: "教学楼、图书馆位置" },
      { title: "选课指南", desc: "公选课、专业选课攻略" }
    ]
  },

  onLoad() {
    console.log("✅ 首页加载成功")
  },

  // 输入框内容变化
  onInputChange(e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  // 点击猜你想问，自动填充到输入框
  onGuessTap(e) {
    const question = e.currentTarget.dataset.question
    this.setData({
      inputValue: question
    })
  },

  // 发送按钮点击
  onSendTap() {
    const { inputValue } = this.data
    if (!inputValue.trim()) {
      wx.showToast({
        title: '请输入问题',
        icon: 'none'
      })
      return
    }
    // 这里后续可以接入AI问答接口
    console.log('发送问题：', inputValue)
    wx.showToast({
      title: '发送成功',
      icon: 'success'
    })
    // 清空输入框
    this.setData({
      inputValue: ''
    })
  }
})