# 校园圈 Campus+（微信小程序 MVP）

面向多所高校的校园社区产品原型。当前版本包含可运行的原生小程序前端演示页面，使用模拟数据；尚未连接真实用户系统、数据库、审核、即时聊天或支付。

## 页面
- 首页：学校切换、校园信息流、分类入口
- 发现：校园频道与热门话题
- 发布：动态编辑与分类选择（演示提交）
- 消息：通知占位
- 我的：个人中心与校园认证入口

## 本地运行
1. 安装并打开微信开发者工具。
2. 导入本项目目录。
3. 将 `project.config.json` 中 `appid` 替换为你自己的小程序 AppID（可先用测试号体验）。
4. 若启用云开发，在微信开发者工具中开通 CloudBase，并将 `app.js` 中环境 ID 替换为真实环境 ID。
5. 点击编译预览。

## 多校数据模型（建议）
所有学校相关业务表均带 `schoolId`，服务端从已认证用户身份读取学校归属，不能信任客户端自行传入的 schoolId。

- `schools`: `{ _id, name, code, status, createdAt }`
- `users`: `{ _id, openid, nickname, avatarUrl, schoolId, studentVerified, role, createdAt }`
- `posts`: `{ _id, schoolId, authorId, category, content, images, topicIds, visibility, status, likeCount, commentCount, createdAt }`
- `comments`: `{ _id, schoolId, postId, authorId, content, status, createdAt }`
- `likes`: `{ _id, schoolId, postId, userId, createdAt }`
- `reports`: `{ _id, schoolId, targetType, targetId, reporterId, reason, status, createdAt }`
- `market_items`: `{ _id, schoolId, sellerId, title, price, images, status, createdAt }`
- `jobs`: `{ _id, schoolId, publisherId, title, company, salary, contact, status, createdAt }`

## 上线前必须完成
1. 微信登录与服务端身份校验；学生认证（校园邮箱/学籍材料人工审核等）。
2. 数据库安全规则：用户只能修改自己的资料；帖子、评论写入必须经云函数校验；管理操作仅管理员可执行。
3. 内容安全：文本/图片内容安全检测、举报、拉黑、屏蔽、人工审核、违规处理和申诉流程。
4. 隐私政策、用户协议、个人信息收集清单、注销与数据删除机制。
5. 兼职招聘主体核验、诈骗风险提示与投诉处理；交易纠纷规则。
6. 依据微信平台要求完成备案、类目、资质与审核。不得在未取得资质时开展受限制业务。

## 迭代顺序
P0：登录、学校选择/认证、发帖、信息流、评论点赞、举报审核。
P1：二手交易、兼职实习、消息通知、搜索。
P2：校园商家、活动报名、广告位、数据分析与运营后台。

## 重要说明
这是产品起步代码，不是已上线服务。示例学校和动态均为虚构演示数据。
