// pages/mine/mine.js
Page({
  // 跳转到我的收藏
  goToCollect() {
    wx.navigateTo({
      url: '/pages/collect/collect'
    })
  },





  // 跳转到系统设置
  goToSetting() {
    wx.navigateTo({
      url: '/pages/setting/setting'
    })
  },

  goToFeedback() {
    wx.navigateTo({url:'/pages/feedback/feedback'})
  },
  goToDatabase() {
    wx.navigateTo({url:'/pages/database/database'})
  },
  goToRank() {
    wx.navigateTo({url:'/pages/rank/rank'})
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: "提示",
      content: "确定要退出登录吗？",
      success: (res) => {
        if (res.confirm) {
          wx.reLaunch({
            url: "/pages/login/login",
          });
        }
      },
    });
  }
})