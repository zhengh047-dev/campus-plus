Page({
 data:{schoolName:'示例大学',posts:[
 {id:1,avatar:'林',author:'林同学',verified:true,school:'示例大学',time:'12分钟前',category:'校园生活',title:'有没有人一起组队准备六级？',content:'最近开始准备英语六级，想找几个同学一起背单词、刷真题。图书馆自习搭子求捞！',topic:'学习搭子',likes:128,comments:36},
 {id:2,avatar:'阿',author:'阿北',school:'示例大学',time:'38分钟前',category:'二手交易',title:'毕业出一套考研资料，保存得很好',content:'专业课资料和公共课笔记都有，需要的同学可以私信，校内自提优先。',topic:'毕业季',likes:56,comments:12},
 {id:3,avatar:'小',author:'小周',verified:true,school:'示例大学',time:'1小时前',category:'校园活动',title:'周末草坪音乐会有人想去吗？',content:'社团准备了一个小型草坪音乐会，欢迎带朋友来玩，现场还有饮品和小游戏。',topic:'周末去哪儿',likes:203,comments:48}
 ]},
 onLoad(){this.setData({schoolName:getApp().globalData.schoolName})},
 chooseSchool(){wx.showActionSheet({itemList:['示例大学','山东大学','济南大学','山东建筑大学'],success:r=>{const n=['示例大学','山东大学','济南大学','山东建筑大学'][r.tapIndex];this.setData({schoolName:n});getApp().globalData.schoolName=n;getApp().globalData.schoolId='school-'+r.tapIndex;}})},
 goDiscover(){wx.navigateTo({url:'/pages/discover/discover'})},
 openCategory(e){wx.navigateTo({url:'/pages/discover/discover?category='+e.currentTarget.dataset.type})}
});