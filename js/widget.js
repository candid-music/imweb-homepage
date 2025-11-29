// 아티스트 데이터
const artistsData = [
  {
    id: 1,
    name: "ALEPH",
    genre: "INDIE",
    image:
      "https://cdn.imweb.me/upload/S202201108df6d9a7e8541/0867798b67aa4.png",
    href: "https://www.youtube.com/@alephriends",
    description:
      "삶과 사랑, 그 너머의 노래로 서사를 짓는 아티스트 알레프 (ALEPH)",
  },
  {
    id: 2,
    name: "Ghvstclub",
    genre: "HIPHOP",
    image:
      "https://cdn.imweb.me/upload/S202201108df6d9a7e8541/7b61a3c5be555.png",
    href: "https://www.instagram.com/ghvstclub/",
    description:
      "무너짐과 재탄생을 반복하는 감정을 표현하는 아티스트 고스트클럽(Ghvstclub)",
  },
  {
    id: 3,
    name: "경제환",
    genre: "INDIE",
    image:
      "https://cdn.imweb.me/upload/S202201108df6d9a7e8541/b24031f7139f6.png",
    href: "https://www.instagram.com/jehwwn/",
    description:
      "하루의 끝, 가장 따뜻하게 스며드는 목소리를 가진 아티스트 경제환",
  },
  {
    id: 4,
    name: "MilliMax",
    genre: "HIPHOP",
    image:
      "https://cdn.imweb.me/upload/S202201108df6d9a7e8541/69858795c1480.png",
    href: "https://www.instagram.com/millimaxlol/",
    description: "Z세대의 감정을 직격하는 아티스트",
  },
];

// 아티스트 리스트 hover 인터랙션
function initArtistInteraction() {
  const artistItems = document.querySelectorAll(".artist-item");
  const isMobile = window.matchMedia("(max-width: 480px)").matches;
  const isTouchDevice =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  artistItems.forEach((item) => {
    if (!isMobile && !isTouchDevice) {
      // Desktop - 마우스 이벤트
      item.addEventListener("mouseenter", function () {
        // 다른 모든 아이템에 dim 클래스 추가
        artistItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.add("dimmed");
          }
        });
      });

      item.addEventListener("mouseleave", function () {
        // 모든 아이템에서 dim 클래스 제거
        artistItems.forEach((otherItem) => {
          otherItem.classList.remove("dimmed");
        });
      });
    }

    // 모바일 터치/클릭 이벤트
    if (isMobile || isTouchDevice) {
      item.addEventListener("click", function (e) {
        // 버튼 클릭이 아닌 경우에만 토글
        if (!e.target.classList.contains("artist-btn")) {
          e.preventDefault();

          const wasActive = item.classList.contains("active");

          // 모든 아이템 초기화
          artistItems.forEach((otherItem) => {
            otherItem.classList.remove("active");
            otherItem.style.opacity = ""; // 불투명도 초기화
            otherItem.style.height = ""; // 높이 초기화
          });

          // 클릭한 아이템 토글 - wasActive가 true면 이미 제거됨, false면 추가
          if (!wasActive) {
            item.classList.add("active");
          }
          // wasActive가 true인 경우는 위에서 이미 제거되었으므로 닫힘 상태가 됨
        }
      });

      // 터치 이벤트 최적화
      item.addEventListener(
        "touchstart",
        function (e) {
          item.dataset.touchStart = Date.now();
        },
        { passive: true }
      );

      item.addEventListener(
        "touchend",
        function (e) {
          const touchDuration = Date.now() - (item.dataset.touchStart || 0);
          // 짧은 탭만 처리 (스크롤과 구분)
          if (touchDuration < 200) {
            // click 이벤트가 처리함
          }
        },
        { passive: true }
      );
    }
  });

  // 윈도우 리사이즈 시 재초기화
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      const newIsMobile = window.matchMedia("(max-width: 480px)").matches;
      if (newIsMobile !== isMobile) {
        location.reload(); // 간단한 재로드로 처리
      }
    }, 250);
  });
}

// Shop 섹션 제품 카드 애니메이션
function initProductCards() {
  const productCards = document.querySelectorAll(".product-card");
  if (!productCards.length) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || index * 100;
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  productCards.forEach((card) => {
    observer.observe(card);
  });
}

// 스크롤 애니메이션
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // 애니메이션 적용할 요소들
  const animateElements = document.querySelectorAll(
    ".scroll-animate, .img-fade-in"
  );
  animateElements.forEach((el) => observer.observe(el));
}

// 초기화
function initComponents() {
  initArtistInteraction();
  initProductCards();
  initScrollAnimations();

  // 스크롤 인디케이터 클릭 시 스크롤
  const scrollIndicator = document.querySelector(".scroll-indicator");
  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", () => {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
    });
  }
}

// circular SVG text 크기 자동 조절 함수
function adjustCircularTextSize() {
  const circularSvg = document.querySelector(".independent-circular-svg");
  const textElement = document.querySelector(".independent-circular-svg text");

  if (!circularSvg || !textElement) return;

  // 컨테이너 크기 가져오기
  const containerWidth = circularSvg.offsetWidth;

  // 컨테이너 크기에 따른 폰트 크기와 letter-spacing 계산
  let fontSize, letterSpacing;

  if (containerWidth <= 160) {
    // Mobile (480px 이하)
    fontSize = 32;
    letterSpacing = 2.8;
  } else if (containerWidth <= 240) {
    // Tablet (768px 이하)
    fontSize = 26;
    letterSpacing = 5.6;
  } else {
    // Desktop
    fontSize = 32;
    letterSpacing = 2.9;
  }

  // SVG text 속성 업데이트
  textElement.setAttribute("font-size", fontSize);
  textElement.setAttribute("letter-spacing", letterSpacing);
}

// DOM이 로드된 후 실행
document.addEventListener("DOMContentLoaded", function () {
  initComponents();
  adjustCircularTextSize();

  // ResizeObserver로 컨테이너 크기 변화 감지
  const circularSvg = document.querySelector(".independent-circular-svg");
  if (circularSvg && window.ResizeObserver) {
    const resizeObserver = new ResizeObserver(() => {
      adjustCircularTextSize();
    });
    resizeObserver.observe(circularSvg);
  }
});

// 윈도우 리사이즈 처리
window.addEventListener("resize", () => {
  adjustCircularTextSize();
});
