文件名：`文档/VERIFY.md`
把下面全部内容完整复制粘贴进去：
```markdown
# 课程任务一第 4 步：后端运行验证报告
验证时间：2026‑12‑01
验证对象：[https://github.com/Alexander](https://github.com/Alexander)‑cloud123/lab‑reservation‑system（MIT协议，Spring Boot 3.2.10 + MyBatis‑Plus + JDK 21 + MySQL 8.0 + Redis 7.0）
验证目录：~/workspace/lab‑backend‑verify/

## 结论先行
**验证通过：后端服务已在本机启动成功，8个接口全部完成真实调用测试。**
> 注意：该开源项目原始功能为教室预约系统，和本项目PRD实验室管理系统存在业务缺口；接口本身可正常运行，后续需要二次开发补齐缺失业务。

## 1. 环境安装
|工具|版本|说明|
|---|---|---|
|OpenJDK|21.0.13.1|apt方式安装|
|Maven|3.9.9|项目构建工具|
|MySQL|8.0.46|数据库，root密码：root，已执行初始化脚本init_db.sql|
|Redis|7.0.15|缓存服务，端口6379|

启动方式：本地直接启动，执行 `mvn spring‑boot:run`，后端监听端口 **8080**。
已根据示例配置生成.env配置文件，配置随机JWT_SECRET密钥。

## 2. 排障记录
1. Maven依赖下载缓慢：配置阿里云Maven镜像源。
2. 网络IPv6问题：增加JVM参数 `-Djava.net.preferIPv4Stack=true`，强制使用IPv4网络，解决连接失败问题。
3. 数据库初始化：执行项目提供sql脚本，初始化5张业务表、测试账号、12间教室基础数据。

启动核心命令参考：
```bash
service mysql start
redis‑server --daemonize yes --port 6379
cd server
mvn spring‑boot:run -Dspring‑boot.run.jvmArguments="-Djava.net.preferIPv4Stack=true"
```

## 3. 接口验证记录
服务启动成功：Tomcat 8080端口启动，Hikari数据库连接池初始化完成。

|序号|接口|请求信息|测试结果|
|---|---|---|---|
|1|管理员登录|POST /api/user/login，admin/admin123，role=1|✅ 通过，返回JWT令牌|
|2|学生登录|POST /api/user/login，zhangsan/123456，role=0|✅ 通过，返回JWT令牌|
|3|教室列表查询|GET /api/classroom/list，携带管理员token|✅ 通过，返回12条教室数据|
|4|预约规则查询|GET /api/config/booking‑rules|✅ 通过，返回预约时间限制配置|
|5|提交预约申请|POST /api/reservation，学生token提交预约表单|✅ 通过，预约提交待审核|
|6|预约冲突检测|提交时间重叠预约，执行冲突校验接口|✅ 通过，能够识别时间冲突|
|7|预约审核|PUT /api/reservation/{id}/audit，管理员审核操作|✅ 通过，可修改预约状态|
|8|数据统计看板|GET /api/stats/overview，管理员token|✅ 通过，返回统计数据|

测试账号：
- 管理员：admin / admin123 （role=1）
- 学生账号：zhangsan /123456（role=0）

## 4. 与PRD需求功能缺口
> 开源项目原有功能：登录、预约提交、预约冲突检测、预约审核、数据看板可以直接复用。
需要二次开发补齐的业务：
1. 缺少院长、二级管理员角色与权限控制
2. 缺少实验室新建申请以及审批流程
3. 没有设备库存、设备借用归还整套业务
4. 缺少站内消息通知模块
5. 缺少操作审计日志相关功能

> 小结：基础预约模块可以复用，角色、设备、实验室新增、消息需要后续开发实现。
```

粘贴完成，提交备注写：`新增后端环境验证报告VERIFY.md`，提交更改。

提交完这份，任务一**全部做完**。你直接复制浏览器上面仓库链接，就可以交给老师。
做完之后，我可以帮你整体检查一遍你的仓库全部文件。
