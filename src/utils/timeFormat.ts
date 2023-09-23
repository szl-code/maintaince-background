// 格式化日期字符串
export function timeFormate(time: string) {
	if (time) {
		const date = new Date(time);
		const year = date.getFullYear(); // 获取年份
		const month = String(date.getMonth() + 1).padStart(2, "0"); // 获取月份，并补零
		const day = String(date.getDate()).padStart(2, "0"); // 获取日期，并补零
		const hour = String(date.getHours()).padStart(2, "0"); // 获取小时，并补零
		const minute = String(date.getMinutes()).padStart(2, "0"); // 获取分钟，并补零
		const second = String(date.getSeconds()).padStart(2, "0"); // 获取秒数，并补零
		return `${year}-${month}-${day} ${hour}:${minute}:${second}`; // 格式化为 "yyyy-MMM-dd HH:mm:ss"
	}
}