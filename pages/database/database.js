// pages/database/database.wxml.js
Page({
  data:{
    list:[
      {id:1,title:"图书馆资源",desc:"期刊、论文、电子图书访问"},
      {id:2,title:"校园知网",desc:"CNKI 数据库入口"},
      {id:3,title:"万方数据",desc:"学位论文、期刊全文"},
      {id:4,title:"维普期刊",desc:"中文科技期刊数据库"},
      {id:5,title:"校内网盘",desc:"教学资料共享"}
    ]
  },
  goToLink(e){
    wx.showToast({title:"正在打开数据库",icon:"none"})
  }
})