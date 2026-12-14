
/*
 * Quantumult X GEO Location Checker
 * 显示出口 IP、国家/地区、城市、运营商及详细信息
 */

if (!$response || $response.statusCode != 200 || !$response.body) {
  $done(null);
  return;
}

const emojis = [
  "🆘", "🈲", "⚠️", "🔞", "📵",
  "🚦", "🏖", "🖥", "📺", "🐧",
  "🐬", "🦉", "🍄", "⛳️", "🚴",
  "🤑", "👽", "🤖", "🎃", "👺",
  "👁", "🐶", "🐼", "🐌", "👥"
];

var city0 = "高谭市";
var isp0 = "Cross-GFW.org";

function getRandomInt(max) {
  return Math.floor(Math.random() * Math.floor(max));
}

function City_ValidCheck(para) {
  if (para) {
    return para;
  } else {
    return city0;
  }
}

function ISP_ValidCheck(para) {
  if (para) {
    return para;
  } else {
    return isp0;
  }
}

function Area_check(para) {
  if (para == "中华民国") {
    return "台湾";
  } else {
    return para || "未知地区";
  }
}

// 国家/地区代码与国旗映射
var flags = new Map([
  ["AC", "🇦🇨"],
  ["AE", "🇦🇪"],
  ["AF", "🇦🇫"],
  ["AI", "🇦🇮"],
  ["AL", "🇦🇱"],
  ["AQ", "🇦🇶"],
  ["AR", "🇦🇷"],
  ["AS", "🇦🇸"],
  ["AT", "🇦🇹"],
  ["AU", "🇦🇺"],
  ["AW", "🇦🇼"],
  ["AX", "🇦🇽"],
  ["AZ", "🇦🇿"],
  ["BA", "🇧🇦"],
  ["BB", "🇧🇧"],
  ["BD", "🇧🇩"],
  ["BE", "🇧🇪"],
  ["BF", "🇧🇫"],
  ["BG", "🇧🇬"],
  ["BH", "🇧🇭"],
  ["BI", "🇧🇮"],
  ["BJ", "🇧🇯"],
  ["BM", "🇧🇲"],
  ["BN", "🇧🇳"],
  ["BO", "🇧🇴"],
  ["BR", "🇧🇷"],
  ["BS", "🇧🇸"],
  ["BT", "🇧🇹"],
  ["BV", "🇧🇻"],
  ["BW", "🇧🇼"],
  ["BY", "🇧🇾"],
  ["BZ", "🇧🇿"],
  ["CA", "🇨🇦"],
  ["CF", "🇨🇫"],
  ["CH", "🇨🇭"],
  ["CK", "🇨🇰"],
  ["CL", "🇨🇱"],
  ["CM", "🇨🇲"],
  ["CN", "🇨🇳"],
  ["CO", "🇨🇴"],
  ["CP", "🇨🇵"],
  ["CR", "🇨🇷"],
  ["CU", "🇨🇺"],
  ["CV", "🇨🇻"],
  ["CW", "🇨🇼"],
  ["CX", "🇨🇽"],
  ["CY", "🇨🇾"],
  ["CZ", "🇨🇿"],
  ["DE", "🇩🇪"],
  ["DG", "🇩🇬"],
  ["DJ", "🇩🇯"],
  ["DK", "🇩🇰"],
  ["DM", "🇩🇲"],
  ["DO", "🇩🇴"],
  ["DZ", "🇩🇿"],
  ["EA", "🇪🇦"],
  ["EC", "🇪🇨"],
  ["EE", "🇪🇪"],
  ["EG", "🇪🇬"],
  ["EH", "🇪🇭"],
  ["ER", "🇪🇷"],
  ["ES", "🇪🇸"],
  ["ET", "🇪🇹"],
  ["EU", "🇪🇺"],
  ["FI", "🇫🇮"],
  ["FJ", "🇫🇯"],
  ["FK", "🇫🇰"],
  ["FM", "🇫🇲"],
  ["FO", "🇫🇴"],
  ["FR", "🇫🇷"],
  ["GA", "🇬🇦"],
  ["GB", "🇬🇧"],
  ["HK", "🇭🇰"],
  ["HU", "🇭🇺"],
  ["ID", "🇮🇩"],
  ["IE", "🇮🇪"],
  ["IL", "🇮🇱"],
  ["IM", "🇮🇲"],
  ["IN", "🇮🇳"],
  ["IS", "🇮🇸"],
  ["IT", "🇮🇹"],
  ["JP", "🇯🇵"],
  ["KR", "🇰🇷"],
  ["LU", "🇱🇺"],
  ["MO", "🇲🇴"],
  ["MX", "🇲🇽"],
  ["MY", "🇲🇾"],
  ["NL", "🇳🇱"],
  ["PH", "🇵🇭"],
  ["RO", "🇷🇴"],
  ["RS", "🇷🇸"],
  ["RU", "🇷🇺"],
  ["RW", "🇷🇼"],
  ["SA", "🇸🇦"],
  ["SB", "🇸🇧"],
  ["SC", "🇸🇨"],
  ["SD", "🇸🇩"],
  ["SE", "🇸🇪"],
  ["SG", "🇸🇬"],
  ["TH", "🇹🇭"],
  ["TN", "🇹🇳"],
  ["TO", "🇹🇴"],
  ["TR", "🇹🇷"],
  ["TV", "🇹🇻"],
  ["TW", "🇨🇳"],
  ["UK", "🇬🇧"],
  ["UM", "🇺🇲"],
  ["US", "🇺🇸"],
  ["UY", "🇺🇾"],
  ["UZ", "🇺🇿"],
  ["VA", "🇻🇦"],
  ["VE", "🇻🇪"],
  ["VG", "🇻🇬"],
  ["VI", "🇻🇮"],
  ["VN", "🇻🇳"],
  ["ZA", "🇿🇦"],
  ["UA", "🇺🇦"],
  ["MD", "🇲🇩"],
  ["AD", "🇦🇩"],
  ["AM", "🇦🇲"],
  ["AO", "🇦🇴"],
  ["KP", "🇰🇵"],
  ["KY", "🇰🇾"],
  ["KZ", "🇰🇿"],
  ["NZ", "🇳🇿"],
  ["PK", "🇵🇰"],
  ["NO", "🇳🇴"],
  ["PT", "🇵🇹"],
  ["PL", "🇵🇱"],
  ["GR", "🇬🇷"],
  ["NG", "🇳🇬"],
  ["MV", "🇲🇻"],
  ["KH", "🇰🇭"],
  ["LA", "🇱🇦"],
  ["GU", "🇬🇺"],
  ["MN", "🇲🇳"],
  ["JO", "🇯🇴"],
  ["IR", "🇮🇷"],
  ["OM", "🇴🇲"],
  ["PS", "🇵🇸"],
  ["NP", "🇳🇵"],
  ["LB", "🇱🇧"],
  ["IQ", "🇮🇶"],
  ["SY", "🇸🇾"],
  ["QA", "🇶🇦"],
  ["GE", "🇬🇪"],
  ["LK", "🇱🇰"],
  ["KG", "🇰🇬"],
  ["ME", "🇲🇪"],
  ["LT", "🇱🇹"],
  ["MT", "🇲🇹"],
  ["MC", "🇲🇨"],
  ["HR", "🇭🇷"],
  ["MK", "🇲🇰"],
  ["LV", "🇱🇻"],
  ["SK", "🇸🇰"],
  ["GI", "🇬🇮"],
  ["SM", "🇸🇲"],
  ["LI", "🇱🇮"],
  ["RE", "🇷🇪"],
  ["PA", "🇵🇦"],
  ["GL", "🇬🇱"],
  ["PE", "🇵🇪"],
  ["PY", "🇵🇾"],
  ["JM", "🇯🇲"],
  ["SR", "🇸🇷"],
  ["GT", "🇬🇹"],
  ["PR", "🇵🇷"],
  ["HN", "🇭🇳"],
  ["NI", "🇳🇮"],
  ["GH", "🇬🇭"],
  ["MA", "🇲🇦"],
  ["LY", "🇱🇾"],
  ["KE", "🇰🇪"],
  ["MU", "🇲🇺"],
  ["TL", "🇹🇱"],
  ["SI", "🇸🇮"],
  ["GF", "🇬🇫"],
  ["TG", "🇹🇬"]
]);

// 解析 GEO API 返回的数据
var obj;

try {
  obj = JSON.parse($response.body);
} catch (e) {
  $done(null);
  return;
}

if (!obj || typeof obj != "object") {
  $done(null);
  return;
}

// 获取国家/地区信息
var countryCode = obj["countryCode"] || "";
var flag = flags.get(countryCode) || "🌐";

var country = Area_check(obj["country"]);
var city = City_ValidCheck(obj["city"]);
var region = obj["regionName"] || "未知";

// 获取 IP
var ip = obj["query"] || "IP未知";

// 获取运营商与网络组织
var isp = ISP_ValidCheck(obj["isp"]);
var org = obj["org"] || obj["as"] || "未知组织";

// 获取时区
var timezone = obj["timezone"] || "未知";

// 首页标题：国旗 + 城市 + IP
var title = flag + " " + city + " · " + ip;

// 首页副标题：运营商 + 国家/地区
var subtitle = isp + " · " + country + " " + region;

// 详细信息
var description =
  "国家/地区: " + country + "\n" +
  "城市: " + city + "\n" +
  "省份/区域: " + region + "\n" +
  "国家代码: " + (countryCode || "未知") + "\n" +
  "IP地址: " + ip + "\n" +
  "运营商: " + isp + "\n" +
  "网络组织: " + org + "\n" +
  "时区: " + timezone;

// 返回 QX
$done({
  title: title,
  subtitle: subtitle,
  ip: ip,
  description: description
});
