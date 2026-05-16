// pages/discover/discover.js
Page({
  data: {
    tabIndex: 0, // 默认选中“推荐”
    newsList: [
      {
        id: 1,
        title: "2026学科竞赛报名通知",
        desc: "多项赛事正在报名，抓紧查看",
        img: ""
      },
      {
        id: 2,
        title: "校园讲座最新安排",
        desc: "学术讲座、技能分享陆续上线",
        img: ""
      },
      {
        id: 3,
        title: "校园论坛热门话题",
        desc: "选课、宿舍、活动讨论合集",
        img: ""
      },
      {
        id: 4,
        title: "校内活动资讯汇总",
        desc: "丰富校园生活，多元活动来袭",
        img: ""
      }
    ]
  },

  // 切换标签
  switchTab(e) {
    const index = parseInt(e.currentTarget.dataset.index)
    this.setData({
      tabIndex: index
    })
    // 这里可以根据 tabIndex 加载不同分类的资讯
    wx.showToast({
      title: `切换到${['推荐','学科竞赛','讲座动态','校园论坛'][index]}`,
      icon: 'none'
    })
  }
})