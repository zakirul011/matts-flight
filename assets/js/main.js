


// counterUp
const countings = document.querySelectorAll(".counting");
const speed = 200;
countings.forEach((counting) => {
	let h = 0;
	const updateCount = () => {
	const target = +counting.getAttribute("data-target");
	const count = +counting.innerText;
	const inc = target / speed;
	if (count < target) {
		counting.innerText = Math.ceil(count + inc);
		setTimeout(updateCount, 1);
	} else {
		counting.innerText = target;
	}
	};
	window.addEventListener("load", () => {
		countingNum()
	});
	window.addEventListener("scroll", () => {
		countingNum()
	});

	function countingNum() {
		let countingTop = counting.getBoundingClientRect().top;
		if (countingTop <= window.innerHeight && h == 0) {
			updateCount();
			h = 1;
		}
	}
});


  //========== STICKY HEADER, BACK TO TOP ==========>	
  const headerArea = document.querySelectorAll('.header-area')
  headerArea.forEach(area => { 
	  let height;
	  window.addEventListener('resize', ()=>{addHeaderHeight()})
	  window.addEventListener('load', ()=>{addHeaderHeight()})
	  function addHeaderHeight() {
		  height = area.clientHeight
		  document.documentElement.style.setProperty('--header-h', height + 'px')
	  }
  });
//========== STICKY HEADER, BACK TO TOP// ==========>

//========== PRELOADER ==========>
window.addEventListener('load', ()=>{
	document.querySelector('.preloader').classList.add('hidden');
})
//========== PRELOADER// ==========>