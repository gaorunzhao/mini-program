// 开业日期（按你的实际开业日期改）：
const openDate = new Date('2022-05-26'); // 示例：2022-05-26 开业

// 当前日期
const today = new Date();

// 计算开业天数
const msPerDay = 1000 * 60 * 60 * 24;
const openDays = Math.floor((today - openDate) / msPerDay);

// 填充“餐厅开业X天”
document.getElementById('open-days').textContent = openDays;

// 填充“今天是YYYY年M月D日”
const year = today.getFullYear();
const month = today.getMonth() + 1;
const day = today.getDate();
document.getElementById('today-text').textContent = `今天是${year}年${month}月${day}日`;

// 厨房评级：可以来自后端，这里写死 4.5 星
const rating = 4.5;
const starContainer = document.getElementById('rating-stars');
const fullStar = '★';
const halfStar = '☆'; // 简单用空星模拟半星，也可以插入 SVG 图标

let starsHtml = '';
for (let i = 1; i <= 5; i++) {
  if (i <= Math.floor(rating)) {
    starsHtml += fullStar;
  } else if (i - rating === 0.5) {
    starsHtml += halfStar;
  } else {
    starsHtml += '☆';
  }
}
starContainer.textContent = starsHtml;

// 按钮示例事件
document.querySelector('.cook-btn').addEventListener('click', () => {
  alert('进入做菜页面（这里写跳转逻辑）');
});

document.querySelector('.order-btn').addEventListener('click', () => {
  alert('进入点菜页面（这里写跳转逻辑）');
});
