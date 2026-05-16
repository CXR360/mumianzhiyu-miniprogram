// pages/chatBot/chatBot.js
Page({
  data: {
    inputValue: '',
    messages: [],
    scrollTop: 0
  },

  // 输入
  onInputChange(e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  // 发送消息（100%可用）
  onSendTap() {
    let value = this.data.inputValue || ''
    value = value.trim()

    if (!value) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }

    // 加入用户消息
    let list = [...this.data.messages]
    list.push({
      role: 'user',
      content: value
    })

    // 加入AI加载中
    list.push({
      role: 'ai',
      content: '',
      loading: true
    })

    this.setData({
      messages: list,
      inputValue: ''
    })

    // 滚动到底
    this.scrollToBottom()

    // AI回复
    setTimeout(() => {
      list = list.map(item => {
        if (item.loading) {
          return {
            role: 'ai',
            content: '你好！我是木棉智语，很高兴为你解答😊',
            loading: false
          }
        }
        return item
      })

      this.setData({ messages: list })
      this.scrollToBottom()
    }, 1200)
  },

  // 滚动到底部
  scrollToBottom() {
    setTimeout(() => {
      this.setData({
        scrollTop: 99999
      })
    }, 100)
  }
})