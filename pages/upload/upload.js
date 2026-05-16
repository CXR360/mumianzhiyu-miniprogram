Page({
  data: {
    images: [],  // 图片列表
    files: []    // 文件列表
  },

  // 选择图片
  chooseImage() {
    wx.chooseImage({
      count: 6,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          images: [...this.data.images, ...res.tempFilePaths]
        })
      }
    })
  },

  // 删除图片
  delImage(e) {
    const index = e.currentTarget.dataset.index
    let images = this.data.images
    images.splice(index, 1)
    this.setData({ images })
  },

  // 选择文件
  chooseFile() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      success: (res) => {
        this.setData({
          files: [...this.data.files, ...res.tempFiles]
        })
      }
    })
  },

  // 提交数据
  submitData() {
    const { images, files } = this.data
    
    if (images.length === 0 && files.length === 0) {
      wx.showToast({
        title: '请选择图片或文件',
        icon: 'none'
      })
      return
    }

    wx.showLoading({ title: '提交中...' })
    
    // 模拟上传提交
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '提交成功',
        icon: 'success'
      })
      
      // 清空表单
      this.setData({
        images: [],
        files: []
      })
    }, 1500)
  }
})