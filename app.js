App({
  globalData: { schoolId: 'demo-university', schoolName: '示例大学', userInfo: null },
  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({ env: '请替换为你的CloudBase环境ID', traceUser: true });
    }
  }
});
