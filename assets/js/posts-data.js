// 文章清单：发布新文章时，只需在此数组顶部加一项即可（首页卡片自动生成）
// file 相对于站点根目录；tags 为字符串数组；summary 为卡片摘要
window.POSTS = [
  {
    "file": "posts/efs-exploit.html",
    "title": "searchsploit 加一个 Python 脚本：复现 Easy File Sharing 远程溢出（EDB-39009）",
    "date": "2026-12-04",
    "tags": ["网络安全", "渗透实验", "漏洞利用", "原创"],
    "summary": "在 Windows 靶机上装 Easy File Sharing Web Server 6.9，用 nmap 认出服务和版本、searchsploit 找到 39009.py，一条命令让靶机弹出计算器。含 SEH 覆盖原理、python2 与端口三个实战坑。"
  },
  {
    "file": "posts/zoomeye-subdomain.html",
    "title": "ZoomEye 空间测绘与子域名收集实操",
    "date": "2026-11-02",
    "tags": ["网络安全", "网络空间测绘", "子域名收集", "原创"],
    "summary": "动手盘点类 ZoomEye 的网络空间测绘引擎，用 ZoomEye 真实跑通 service/port/app/banner/country 多条件检索（含两个“0 结果”踩坑彩蛋），再用证书透明度（crt.sh）与搜索引擎语法两种被动手法收集子域名，并聊聊被动收集与主动探测的边界。"
  },
  {
    "file": "posts/pikachu-target.html",
    "title": "皮卡丘靶场搭建与首关通关：从 0 搭环境到读懂 XSS 源码",
    "date": "2026-11-01",
    "tags": ["网络安全", "靶场", "XSS", "源码分析", "原创"],
    "summary": "在 Kali 上用 LAMP 搭建 Pikachu 漏洞练习平台，亲手通关反射型 XSS，并深入源码分析漏洞成因（用户输入未转义直接拼 HTML）与修复方案（htmlspecialchars 输出编码）。含搭建白屏排错。"
  },
  {
    "file": "posts/smiley-poc.html",
    "title": "笑脸漏洞 PoC 实战：一个 :) 拿下 root shell（CVE-2011-2523）",
    "date": "2026-10-31",
    "tags": ["网络安全", "渗透实验", "Python", "原创"],
    "summary": "用 Python 写 vsftpd 2.3.4 笑脸后门检测 PoC，在 Kali + Metasploitable2 授权实验环境里四步拿到 root：指纹扫描、nc 触发、连 6200 验证，含源码截图与四个实战踩坑。"
  },
  {
    "file": "posts/curl-shicao.html",
    "title": "用 curl 亲手摸一摸 HTTP：5 条命令看懂请求与响应",
    "date": "2026-10-31",
    "tags": ["网络", "HTTP", "工具", "原创"],
    "summary": "在 Windows 自带的 cmd 里用 5 条真实 curl 命令摸 HTTP：看响应头、跟随重定向、发 POST、调 GitHub API、测耗时，每条都配真实截图与逐行解读。"
  },
  {
    "file": "posts/qq-liuliang-fenxi.html",
    "title": "用 Wireshark 看 QQ 流量：它走 TCP 还是 UDP，内容加密了吗",
    "date": "2026-10-19",
    "tags": ["网络", "抓包", "原创"],
    "summary": "自己抓一份 QQ 真实流量，用会话统计、信息熵和文件头特征搜索，回答三个问题：TCP 还是 UDP、加密还是明文、能否从抓包恢复明文文件。"
  },
  {
    "file": "posts/suanfa-rumen.html",
    "title": "算法入门：它到底是什么，又该怎么衡量",
    "date": "2026-09-28",
    "tags": ["算法", "原创"],
    "summary": "原创。从生活化例子讲清算法是什么，用大 O 表示法衡量好坏，并用「两数之和」的暴力 vs 哈希、以及二分查找，体会不同解法的效率差距。"
  },
  {
    "file": "posts/dengbao2-0.html",
    "title": "我对等保2.0的理解",
    "date": "2026-09-28",
    "tags": ["网络安全"],
    "summary": "等保2.0 是什么、法律地位如何、核心思想“一个中心三重防护”、保护对象与技术管理要点，以及它和等保1.0 的主要区别。"
  }
];
