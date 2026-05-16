Page({
  data: {
    taskText: '',
    priorityList: ['低', '中', '高'],
    currentPriority: 1, // 默认选中“中”
    taskList: [
      {id:1, name:'完成作业', priority:'中', done:false},
      {id:2, name:'准备考试', priority:'高', done:false}
    ]
  },

  onTaskInput(e) {
    this.setData({
      taskText: e.detail.value
    })
  },

  onPriorityChange(e) {
    this.setData({
      currentPriority: parseInt(e.detail.value)
    })
  },

  addTask() {
    const {taskText, taskList, priorityList, currentPriority} = this.data
    if (!taskText.trim()) return
    taskList.unshift({
      id: Date.now(),
      name: taskText,
      priority: priorityList[currentPriority],
      done: false
    })
    this.setData({
      taskList,
      taskText: ''
    })
  },

  onCheckChange(e) {
    const id = parseInt(e.currentTarget.value)
    const list = this.data.taskList.map(item => {
      if (item.id === id) {
        item.done = !item.done
      }
      return item
    })
    this.setData({taskList: list})
  },

  delTask(e) {
    const id = parseInt(e.currentTarget.dataset.id)
    const list = this.data.taskList.filter(item => item.id !== id)
    this.setData({taskList: list})
  }
})