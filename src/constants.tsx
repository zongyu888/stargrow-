import { Post, User, Comment } from './types';

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: '极域电子教室破解软件防控制与断网阻止工具',
    description: '提供一款针对极域电子教室的破解软件，使全屏广播失效并转为窗口模式，自由操作电脑且防止被老师控制...',
    thumbnail: 'https://picsum.photos/seed/tech1/400/250',
    tags: ['绿色资源', '资源分享', '精简工具', '轻量软件', '绿化插件'],
    author: '微生',
    time: '4个月前',
    views: 176,
    comments: 1,
    isSticky: true,
  },
  {
    id: '2',
    title: 'WinRAR 解压缩软件免费版下载 | 32/64 位无广告版 + 完整安装配置教程',
    description: '软件核心优势简介 WinRAR 作为经典解压缩工具，核心优势远超同类软件，日常使用性价比极高：高压缩率...',
    thumbnail: 'https://picsum.photos/seed/tech2/400/250',
    tags: ['绿色资源', '资源分享', '轻量软件', '软件绿化', '无广告版'],
    author: '微生',
    time: '23天前',
    views: 68,
    comments: 0,
  },
  {
    id: '3',
    title: 'Clash Verge 进阶配置教程：彻底解决 WebRTC / DNS IP 泄漏 + 精准分流规则详解',
    description: '本教程将详细介绍如何配置 Clash Verge 以实现更高程度的匿名性和分流效率...',
    thumbnail: 'https://picsum.photos/seed/tech3/400/250',
    tags: ['编程技术', '网络技术', '网络安全', 'IP配置'],
    author: '微生',
    time: '5个月前',
    views: 1421,
    comments: 0,
  },
  {
    id: '4',
    title: '10个实用 CSS 属性盘点：提升界面质感与前端开发效率',
    description: '在现代前端开发中，CSS 的许多新特性已经得到了广泛支持。本文将分享10个非常实用的属性...',
    thumbnail: 'https://picsum.photos/seed/tech4/400/250',
    tags: ['编程技术', '计算机编程', '代码片段', '项目实战'],
    author: '微生',
    time: '7个月前',
    views: 335,
    comments: 0,
  },
  {
    id: '5',
    title: 'Win11 25H2 跳过微软账户教程：8 种有效方法创建本地账户，无需联网强制登录！',
    description: '很多小伙伴在安装 Win11 时会被强制要求登录微软账户，本文总结了目前最新的绕过方法...',
    thumbnail: 'https://picsum.photos/seed/tech5/400/250',
    tags: ['编程技术', '网络技术', '精简工具', '轻量软件'],
    author: '微生',
    time: '5个月前',
    views: 335,
    comments: 0,
  }
];

export const MOCK_USERS: User[] = [
  { id: '1', name: '灰色的末影', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow', vipLevel: 1 },
  { id: '2', name: 'kokokjkj', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ko', vipLevel: 1 },
  { id: '3', name: 'ofinde22', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Of', vipLevel: 1 },
  { id: '4', name: '用户50035756', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User1', vipLevel: 1 },
  { id: '5', name: '小小', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Xiao', vipLevel: 1 },
];

export const MOCK_COMMENTS: Comment[] = [
  { id: '1', user: 'hello world', content: 'hello world', time: '19天前' },
  { id: '2', user: '灰色的末影', content: 'oioioioioiooo', time: '23天前' },
  { id: '3', user: 'kokokjkj', content: '没有档案', time: '24天前' },
];

export const TAGS = [
  '项目实战 (2)', '轻量软件 (12)', '软件绿化 (7)', '证书续签 (1)', '网络安全 (4)', '绿色软件 (2)', '绿化版下... (1)', '绿化插件 (8)', '精简工具 (15)', '激活码 (1)', '无广告版 (4)', '数据库 (1)', '图片 (1)', '免费域名 (1)', '免费SSL (2)'
];
