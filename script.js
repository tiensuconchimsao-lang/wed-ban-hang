document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  let isMenuOpen = false;

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      isMenuOpen = !isMenuOpen;
      if (isMenuOpen) {
        navMenu.classList.add('active');
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      } else {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });

    document.addEventListener('click', (event) => {
      if (isMenuOpen && !navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        isMenuOpen = false;
      }
    });
  }

  // 2. Sticky Header Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#' && targetId.startsWith('#')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // 4. Custom Toast Notification function
  function showToast(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translate(-50%, 100px)'; // Start hidden below
    toast.style.backgroundColor = 'var(--primary)';
    toast.style.color = 'var(--white)';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = 'var(--radius-full)';
    toast.style.boxShadow = 'var(--shadow-lg)';
    toast.style.zIndex = '1000';
    toast.style.fontWeight = '600';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right: 8px;"></i> ${message}`;
    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.style.transform = 'translate(-50%, 0)';
      toast.style.opacity = '1';
    }, 10);

    // Animate out
    setTimeout(() => {
      toast.style.transform = 'translate(-50%, 100px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // 5. Add to Cart Animation
  const cartBtns = document.querySelectorAll('.product-actions .btn-action:last-child');
  const cartCountElements = document.querySelectorAll('.cart-count');

  cartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation(); // Ngăn click lan ra link thẻ sản phẩm

      const originalIcon = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i>';
      btn.style.backgroundColor = 'var(--secondary)';
      btn.style.color = 'var(--white)';
      btn.style.transform = 'scale(1.1)';

      // Tăng số đếm giỏ hàng trên Header
      cartCountElements.forEach(countBadge => {
        let currentCount = parseInt(countBadge.textContent) || 0;
        countBadge.textContent = currentCount + 1;

        // Hiệu ứng giật nhẹ thông báo
        countBadge.style.transform = 'scale(1.5)';
        countBadge.style.transition = 'transform 0.2s';
        setTimeout(() => countBadge.style.transform = 'scale(1)', 300);
      });

      showToast('Đã thêm sản phẩm vào giỏ hàng!');

      setTimeout(() => {
        btn.innerHTML = originalIcon;
        btn.style.backgroundColor = '';
        btn.style.color = '';
        btn.style.transform = '';
      }, 1500);
    });
  });

  // 6. Wishlist (Yêu thích) Logic
  const favBtns = document.querySelectorAll('.product-actions .btn-action:first-child');
  favBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const icon = btn.querySelector('i');
      if (icon.classList.contains('fa-regular')) {
        // Trái tim đặc màu đỏ
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        icon.style.color = '#EF4444';

        // Hoạt ảnh phóng to nhẹ
        btn.style.transform = 'scale(1.2)';
        setTimeout(() => btn.style.transform = '', 200);

        showToast('Đã thêm vào mục yêu thích!');
      } else {
        // Trái tim rỗng
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
        icon.style.color = '';
        showToast('Đã xóa khỏi mục yêu thích!');
      }
    });
  });

  // 7. Quick View (Xem nhanh) Dummy Logic
  const quickViewBtns = document.querySelectorAll('.product-actions .btn-action:nth-child(2)');
  quickViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showToast('Đang tải dữ liệu Xem nhanh...');
    });
  });

  // 8. Newsletter Subscription (Đăng ký email)
  const ctaBtn = document.querySelector('.cta button');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const input = document.querySelector('.cta input');
      if (input && input.value.trim() !== '' && input.value.includes('@')) {
        showToast('Cảm ơn bạn! Đăng ký nhận bản tin thành công.');
        input.value = ''; // Xóa email sau khi đăng ký
      } else {
        // Lắc nhẹ input báo lỗi
        if (input) {
          input.style.border = '2px solid #EF4444';
          input.style.transform = 'translateX(-10px)';
          setTimeout(() => input.style.transform = 'translateX(10px)', 100);
          setTimeout(() => input.style.transform = 'translateX(-10px)', 200);
          setTimeout(() => input.style.transform = 'translateX(0)', 300);
        }
      }
    });
  }

  // 9. Cart Page Logic (Trang giỏ hàng)
  // Logic tăng giảm số lượng mua
  const qtyMinusBtns = document.querySelectorAll('.fa-minus');
  const qtyPlusBtns = document.querySelectorAll('.fa-plus');
  const deleteBtns = document.querySelectorAll('.fa-trash-can');

  qtyMinusBtns.forEach(icon => {
    const btn = icon.parentElement;
    if (btn.tagName === 'BUTTON') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const span = btn.nextElementSibling;
        if (span && span.tagName === 'SPAN') {
          let val = parseInt(span.textContent);
          if (val > 1) {
            span.textContent = val - 1;
            // Ở đây có thể tính toán lại tổng giá (để demo, chỉ sửa text nội bộ HTML)
          }
        }
      });
    }
  });

  qtyPlusBtns.forEach(icon => {
    const btn = icon.parentElement;
    if (btn.tagName === 'BUTTON') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const span = btn.previousElementSibling;
        if (span && span.tagName === 'SPAN') {
          let val = parseInt(span.textContent);
          span.textContent = val + 1;
        }
      });
    }
  });

  // Logic xóa sản phẩm trong giỏ hàng
  deleteBtns.forEach(icon => {
    const btn = icon.parentElement;
    if (btn.tagName === 'BUTTON') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const row = btn.closest('tr');
        if (row) {
          // Hiệu ứng mờ dần
          row.style.opacity = '0';
          row.style.transform = 'translateX(-30px)';
          row.style.transition = 'all 0.4s ease';
          setTimeout(() => {
            row.remove();
            showToast('Đã bỏ sản phẩm khỏi giỏ hàng.');
            // Cập nhật lại số lượng badge nếu cần
            cartCountElements.forEach(countBadge => {
              let currentCount = parseInt(countBadge.textContent) || 0;
              if (currentCount > 0) countBadge.textContent = currentCount - 1;
            });
          }, 400);
        }
      });
    }
  });

  // Nút thanh toán trang Giỏ Hàng
  if (window.location.href.includes('cart.html')) {
    const checkoutBtn = document.querySelector('.btn-primary');
    if (checkoutBtn && checkoutBtn.textContent.includes('thanh toán')) {
      checkoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Đang chuyển sang cổng thanh toán bằng thẻ...');
      });
    }
  }

  // 10. Products Page Logic (Bộ lọc trang sản phẩm)
  const productsGrid = document.querySelector('.products-grid');
  const pathName = window.location.pathname;
  if (productsGrid && (pathName.includes('products.html') || pathName.endsWith('/'))) {
    const productCards = Array.from(productsGrid.querySelectorAll('.product-card'));
    const priceRange = document.querySelector('input[type="range"]');
    const checkboxes = document.querySelectorAll('aside input[type="checkbox"]');
    const sortSelect = document.querySelector('select');

    // Select the results count span by checking its content structure
    const resultsCountSpans = document.querySelectorAll('span');
    let resultsCount = null;
    resultsCountSpans.forEach(span => {
      if (span.textContent.includes('Hiển thị') && span.textContent.includes('kết quả')) {
        resultsCount = span;
      }
    });

    function parsePrice(str) {
      if (!str) return 0;
      return parseInt(str.replace(/[^0-9]/g, ''));
    }

    if (checkboxes.length > 0) {
      const allCheckbox = checkboxes[0];

      checkboxes.forEach((cb, index) => {
        cb.addEventListener('change', () => {
          if (index === 0 && cb.checked) {
            checkboxes.forEach((c, i) => { if (i !== 0) c.checked = false; });
          } else if (index !== 0 && cb.checked) {
            allCheckbox.checked = false;
          }
          applyFilters();
        });
      });
    }

    if (priceRange) {
      priceRange.addEventListener('input', (e) => {
        const val = parseInt(e.target.value).toLocaleString('vi-VN');
        const textDisplay = e.target.nextElementSibling;
        if (textDisplay && textDisplay.children.length === 2) {
          textDisplay.children[1].textContent = val + '₫';
        }
      });
      priceRange.addEventListener('change', applyFilters);
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', applyFilters);
    }

    let currentPage = 1;
    const itemsPerPage = 4;
    const paginationContainer = document.getElementById('pagination-container');

    function updateView(filteredCards) {
      const totalPages = Math.ceil(filteredCards.length / itemsPerPage) || 1;
      if (currentPage > totalPages) currentPage = totalPages;

      const startIndex = (currentPage - 1) * itemsPerPage;
      const paginatedCards = filteredCards.slice(startIndex, startIndex + itemsPerPage);

      productsGrid.innerHTML = '';
      if (paginatedCards.length > 0) {
        paginatedCards.forEach(card => productsGrid.appendChild(card));
      } else {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--gray-500);">Không tìm thấy sản phẩm nào phù hợp với bộ lọc.</div>';
      }

      if (resultsCount) {
        const endRange = Math.min(startIndex + itemsPerPage, filteredCards.length);
        if (filteredCards.length === 0) {
          resultsCount.textContent = `Hiển thị 0 kết quả`;
        } else {
          resultsCount.textContent = `Hiển thị ${startIndex + 1}-${endRange} trên ${filteredCards.length} kết quả`;
        }
      }

      if (paginationContainer) {
        paginationContainer.innerHTML = '';
        if (totalPages > 1) {
          const prevBtn = document.createElement('button');
          prevBtn.style.cssText = 'width: 40px; height: 40px; border-radius: var(--radius-sm); border: 1px solid var(--gray-300); background: var(--white); cursor: pointer;';
          prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
          prevBtn.disabled = currentPage === 1;
          if (prevBtn.disabled) {
            prevBtn.style.opacity = '0.5';
            prevBtn.style.cursor = 'not-allowed';
          }
          prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; updateView(filteredCards); window.scrollTo({ top: productsGrid.offsetTop - 100, behavior: 'smooth' }); } };
          paginationContainer.appendChild(prevBtn);

          for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            if (i === currentPage) {
              pageBtn.style.cssText = 'width: 40px; height: 40px; border-radius: var(--radius-sm); border: none; background: var(--primary); color: white; font-weight: bold; cursor: pointer;';
            } else {
              pageBtn.style.cssText = 'width: 40px; height: 40px; border-radius: var(--radius-sm); border: 1px solid var(--gray-300); background: var(--white); cursor: pointer;';
            }
            pageBtn.textContent = i;
            pageBtn.onclick = () => { currentPage = i; updateView(filteredCards); window.scrollTo({ top: productsGrid.offsetTop - 100, behavior: 'smooth' }); };
            paginationContainer.appendChild(pageBtn);
          }

          const nextBtn = document.createElement('button');
          nextBtn.style.cssText = 'width: 40px; height: 40px; border-radius: var(--radius-sm); border: 1px solid var(--gray-300); background: var(--white); cursor: pointer;';
          nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
          nextBtn.disabled = currentPage === totalPages;
          if (nextBtn.disabled) {
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
          }
          nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; updateView(filteredCards); window.scrollTo({ top: productsGrid.offsetTop - 100, behavior: 'smooth' }); } };
          paginationContainer.appendChild(nextBtn);
        }
      }
    }

    function applyFilters() {
      const maxPrice = priceRange ? parseInt(priceRange.value) : Infinity;

      let selectedCategories = [];
      let isAllCategories = true;

      if (checkboxes.length > 0) {
        checkboxes.forEach((cb, index) => {
          if (index !== 0 && cb.checked) {
            const catText = cb.parentElement.textContent.replace(/\([\d]+\)/, '').trim().toLowerCase();
            selectedCategories.push(catText);
          }
        });
        isAllCategories = checkboxes[0].checked || selectedCategories.length === 0;
      }

      const filteredCards = productCards.filter(card => {
        const catElement = card.querySelector('.product-category');
        const priceElement = card.querySelector('.product-price');

        const cardCategory = catElement ? catElement.textContent.trim().toLowerCase() : '';
        const cardPrice = priceElement ? parsePrice(priceElement.textContent) : 0;

        const matchCategory = isAllCategories || selectedCategories.some(cat => cardCategory.includes(cat) || cat.includes(cardCategory));
        const matchPrice = cardPrice <= maxPrice;

        return matchCategory && matchPrice;
      });

      if (sortSelect) {
        const sortMode = sortSelect.value;
        if (sortMode === 'Giá: Thấp đến Cao') {
          filteredCards.sort((a, b) => parsePrice(a.querySelector('.product-price').textContent) - parsePrice(b.querySelector('.product-price').textContent));
        } else if (sortMode === 'Giá: Cao đến Thấp') {
          filteredCards.sort((a, b) => parsePrice(b.querySelector('.product-price').textContent) - parsePrice(a.querySelector('.product-price').textContent));
        } else if (sortMode === 'Mới nhất') {
          filteredCards.sort((a, b) => {
            const aNew = a.querySelector('.product-badge') && a.querySelector('.product-badge').textContent === 'New' ? 1 : 0;
            const bNew = b.querySelector('.product-badge') && b.querySelector('.product-badge').textContent === 'New' ? 1 : 0;
            return bNew - aNew;
          });
        }
      }

      currentPage = 1;
      updateView(filteredCards);
    }
  }

  // 11. Theme Toggle Logic (Sáng Tối) 
  // Chạy ngay khi tải xong DOM
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');

  // Kiểm tra lưu trữ trước đó trong trình duyệt
  const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  function updateThemeIcons(theme) {
    themeToggleBtns.forEach(btn => {
      btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
  }

  // Cập nhật biểu tượng khi vừa vào trang
  updateThemeIcons(currentTheme);

  // Khi người dùng bấm click đổi giao diện
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);

      updateThemeIcons(newTheme);
    });
  });

});
