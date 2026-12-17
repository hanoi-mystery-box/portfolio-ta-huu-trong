(function () {
  "use strict";

  var GALLERIES = {
    "bai-1": [
      {
        src: "anh/b1-01.png",
        caption: "Biểu tượng File Explorer trên thanh tác vụ Windows"
      },
      {
        src: "anh/b1-02.png",
        caption: "Ổ đĩa C: trong mục PC này"
      },
      {
        src: "anh/b1-03.png",
        caption: "Thư mục tài liệu trong ổ C:"
      },
      {
        src: "anh/b1-04.png",
        caption: "Thư mục thực hành vừa tạo (đã ẩn tên riêng)"
      },
      {
        src: "anh/b1-05.png",
        caption: "File Explorer báo thư mục thực hành còn trống"
      },
      {
        src: "anh/b1-06.png",
        caption: "Tệp văn bản mới có tên GhiChu.txt"
      },
      {
        src: "anh/b1-07.png",
        caption: "Tên mới của tệp là GhiChuQuanTrong.txt"
      },
      {
        src: "anh/b1-08.png",
        caption: "Tệp đã đổi tên và thư mục con TaiLieu"
      },
      {
        src: "anh/1-3.jpg",
        caption: "Chọn thư mục đích TaiLieu để sao chép tệp"
      },
      {
        src: "anh/1-3c.jpg",
        caption: "Bản sao GhiChuQuanTrong.txt trong TaiLieu"
      },
      {
        src: "anh/b1-11.png",
        caption: "Mục Dichuyen.txt ở thư mục gốc. Windows ghi loại là “Thư mục tệp”."
      },
      {
        src: "anh/1-3b.jpg",
        caption: "Chọn Dichuyen.txt ở thư mục gốc để di chuyển"
      },
      {
        src: "anh/b1-13.png",
        caption: "GhiChuQuanTrong.txt và thư mục Dichuyen.txt cùng xuất hiện trong TaiLieu"
      },
      {
        src: "anh/b1-14.png",
        caption: "Lệnh Xóa bỏ trên menu của tệp ghi chú"
      },
      {
        src: "anh/b1-15.png",
        caption: "Hộp thoại xác nhận xóa vĩnh viễn thư mục Dichuyen.txt"
      },
      {
        src: "anh/b1-16.png",
        caption: "Thuộc tính tệp ghi chú trong Thùng rác và nút Khôi phục"
      },
      {
        src: "anh/b1-17.png",
        caption: "Tệp ghi chú xuất hiện lại bên cạnh thư mục Dichuyen.txt"
      }
    ],
    "bai-2": [
      {
        src: "anh/2-scholar.jpg",
        caption: "Google Scholar · Kết quả tìm kiếm về sự cố Thư viện Anh"
      },
      {
        src: "anh/2-iam.jpg",
        caption: "Google Scholar · Kết quả tài liệu về quản lý định danh và truy cập thư viện"
      },
      {
        src: "anh/2-2.jpg",
        caption: "Bài báo của Houghton và cộng sự trên tạp chí ITAL"
      },
      {
        src: "anh/2-3.jpg",
        caption: "Bài viết của Moira Fiscus dưới góc nhìn nghiệp vụ thư viện"
      },
      {
        src: "anh/2-1.jpg",
        caption: "Tiêu chuẩn NIST SP 800-207A về mô hình kiểm soát truy cập"
      }
    ],
    "bai-3": [
      {
        src: "anh/3-2.jpg",
        caption: "ChatGPT · Lần thử lại với ví dụ khu rừng"
      },
      {
        src: "anh/3-0.jpg",
        caption: "Tác vụ tóm tắt đoạn trích triết học thành chủ đề, luận điểm và khái niệm chính"
      },
      {
        src: "anh/3-3.jpg",
        caption: "Tạo bộ câu hỏi ôn tập Triết học theo thang nhận thức Bloom"
      },
      {
        src: "anh/3-4.jpg",
        caption: "Đáp án chi tiết và thang điểm cho phần câu hỏi vận dụng"
      }
    ],
    "bai-4": [
      {
        src: "anh/4-sheetFinal.jpg",
        caption: "Google Sheets · Chín đầu việc của nhóm"
      },
      {
        src: "anh/4-trello2.jpg",
        caption: "Trello · Hai thẻ công việc thiết kế và hoàn thiện bản xuất poster"
      },
      {
        src: "anh/4-doc.jpg",
        caption: "Google Docs · Bản thảo nội dung ứng dụng AI trong giao tiếp và hợp tác"
      },
      {
        src: "anh/4-drive.jpg",
        caption: "Google Drive · Tổ chức thư mục lưu trữ chung của dự án"
      },
      {
        src: "anh/4-hop-truc-tuyen.png",
        caption: "Ảnh chụp màn hình cuộc gọi trực tuyến. Bộ đếm trong giao diện hiển thị 6 người tham gia."
      }
    ],
    "bai-5": [
      {
        src: "anh/5-4.jpg",
        caption: "PowerPoint · Bộ năm slide làm lại từ nội dung Pomodoro"
      },
      {
        src: "anh/5-doc2.jpg",
        caption: "Google Docs · Bảng tùy biến nhịp học Pomodoro 25/5 và 50/10"
      },
      {
        src: "anh/5-3.jpg",
        caption: "ChatGPT · Câu lệnh tối ưu rút gọn nội dung thành năm khối cho sinh viên Quản lý thông tin"
      },
      {
        src: "anh/5-3c.jpg",
        caption: "ChatGPT · Câu trả lời chi tiết kèm quy tắc chuẩn bị 3-2-1"
      },
      {
        src: "anh/5-5.jpg",
        caption: "PowerPoint · Slide cuối trình bày quy tắc chuẩn bị trước giờ học"
      }
    ],
    "pomodoro-slides": [
      {
        src: "anh/pomodoro/slide-1.png",
        caption: "Slide 1: Học tập với Pomodoro · 25 phút tập trung, 5 phút nghỉ"
      },
      {
        src: "anh/pomodoro/slide-2.png",
        caption: "Slide 2: Biên mục tài liệu · 25 phút rà soát Zotero, 5 phút nghỉ"
      },
      {
        src: "anh/pomodoro/slide-3.png",
        caption: "Slide 3: Viết tổng quan · 50 phút đọc và so sánh hai bài, 10 phút nghỉ"
      },
      {
        src: "anh/pomodoro/slide-4.png",
        caption: "Slide 4: Học nhóm qua Google Docs · 25 phút cùng làm, 5 phút nghỉ"
      },
      {
        src: "anh/pomodoro/slide-5.png",
        caption: "Slide 5: Chuẩn bị trước giờ học · 3 việc cần làm, 2 nguồn gây nhiễu"
      }
    ],
    "bai-6": [
      {
        src: "anh/6-3.jpg",
        caption: "Gemini · Lần đối chiếu lại tài liệu và số liệu thiếu nguồn"
      },
      {
        src: "anh/6-scholar.jpg",
        caption: "Google Scholar · Tra cứu bài báo gốc của Gran, Booth và Bucher"
      },
      {
        src: "anh/6-cite.jpg",
        caption: "Google Scholar · Đối chiếu thông tin thư mục và trích dẫn chuẩn APA"
      },
      {
        src: "anh/6-4.jpg",
        caption: "Infographic tóm tắt quy tắc sử dụng AI có trách nhiệm trong học tập và nghiên cứu"
      },
      {
        src: "anh/6-1.jpg",
        caption: "Hướng dẫn của UNESCO về AI tạo sinh trong giáo dục và nghiên cứu"
      }
    ]
  };

  var dialog = document.getElementById("lightbox");
  var lightboxImg = dialog ? dialog.querySelector(".lightbox-img") : null;
  var lightboxCaption = dialog ? dialog.querySelector(".lightbox-caption") : null;
  var lightboxStatus = dialog ? dialog.querySelector(".lightbox-status") : null;
  var lightboxClose = dialog ? dialog.querySelector(".lightbox-close") : null;
  var lightboxPrev = dialog ? dialog.querySelector(".lightbox-prev") : null;
  var lightboxNext = dialog ? dialog.querySelector(".lightbox-next") : null;
  var lightboxStage = dialog ? dialog.querySelector(".lightbox-stage") : null;

  var activeGallery = null;

  function isLightboxOpen() {
    return Boolean(dialog && dialog.open);
  }

  function syncLightbox() {
    if (!activeGallery || !dialog || !lightboxImg) {
      return;
    }
    var item = activeGallery.items[activeGallery.index];
    if (!item || !item.src) {
      return;
    }
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
    if (lightboxStatus) {
      lightboxStatus.textContent =
        activeGallery.label +
        " · " +
        (activeGallery.index + 1) +
        " / " +
        activeGallery.items.length;
    }
  }

  function openLightbox(galleryState) {
    if (!dialog || !galleryState) {
      return;
    }
    activeGallery = galleryState;
    syncLightbox();
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    }
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!dialog || !dialog.open) {
      return;
    }
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function attachSwipe(element, onPrev, onNext) {
    if (!element) {
      return { wasSwiped: function () { return false; } };
    }
    var startX = 0;
    var startY = 0;
    var tracking = false;
    var swipedAt = 0;

    element.addEventListener(
      "touchstart",
      function (e) {
        if (!e.touches || e.touches.length !== 1) {
          tracking = false;
          return;
        }
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      },
      { passive: true }
    );

    element.addEventListener(
      "touchend",
      function (e) {
        if (!tracking || !e.changedTouches || e.changedTouches.length === 0) {
          return;
        }
        tracking = false;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;

        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          swipedAt = Date.now();
          if (dx < 0) {
            onNext();
          } else {
            onPrev();
          }
        }
      },
      { passive: true }
    );

    return {
      wasSwiped: function () {
        return Date.now() - swipedAt < 350;
      }
    };
  }

  function initGallery(figureEl) {
    var articleEl = figureEl.closest("article");
    var articleId = articleEl ? articleEl.id : "";
    var galleryKey = figureEl.getAttribute("data-gallery") || articleId;
    var configuredItems = galleryKey && GALLERIES[galleryKey] ? GALLERIES[galleryKey] : null;
    var thumbButtons = Array.prototype.slice.call(figureEl.querySelectorAll(".thumb"));

    var items = [];
    if (configuredItems && configuredItems.length > 0) {
      items = configuredItems.slice();
    } else {
      thumbButtons.forEach(function (btn) {
        var src = btn.getAttribute("data-src");
        var caption = btn.getAttribute("data-caption") || "";
        if (src) {
          items.push({ src: src, caption: caption });
        }
      });
    }

    if (items.length === 0) {
      return;
    }

    var mainImg = figureEl.querySelector(".gallery-main-img");
    var stageBtn = figureEl.querySelector(".gallery-stage");
    var captionEl = figureEl.querySelector(".gallery-caption");
    var countEl = figureEl.querySelector(".gallery-count");
    var prevBtn = figureEl.querySelector(".gallery-prev");
    var nextBtn = figureEl.querySelector(".gallery-next");
    var origLink = figureEl.querySelector(".gallery-orig-link");
    var sectionEl = figureEl.closest(".slide-deck-section");
    var rawLink = sectionEl ? sectionEl.querySelector(".gallery-raw-link") : null;
    var label = figureEl.getAttribute("data-title") || (galleryKey ? galleryKey.toUpperCase() : "Minh chứng");

    var state = {
      id: galleryKey,
      label: label,
      items: items,
      index: 0,
      stageBtn: stageBtn,
      setIndex: function (nextIndex) {
        var total = state.items.length;
        var normalized = ((nextIndex % total) + total) % total;
        var current = state.items[normalized];
        if (!current || !current.src) {
          return;
        }
        state.index = normalized;

        if (mainImg) {
          mainImg.src = current.src;
          mainImg.alt = current.caption;
        }
        if (captionEl) {
          captionEl.textContent = current.caption;
        }
        if (countEl) {
          countEl.textContent = normalized + 1 + " / " + total;
        }
        if (origLink) {
          origLink.href = current.src;
          origLink.textContent = "Xem ảnh gốc (" + (normalized + 1) + " / " + total + ")";
        }
        if (rawLink) {
          rawLink.href = current.src;
        }

        thumbButtons.forEach(function (btn, idx) {
          var active = idx === normalized;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });

        if (isLightboxOpen() && activeGallery === state) {
          syncLightbox();
        }
      },
      step: function (delta) {
        state.setIndex(state.index + delta);
      }
    };

    // Đồng bộ thumbnail với dữ liệu chuẩn để luôn khớp 100% ảnh và chú thích
    thumbButtons.forEach(function (btn, idx) {
      var item = items[idx];
      if (item && item.src) {
        var thumbImg = btn.querySelector("img");
        if (thumbImg) {
          thumbImg.src = item.src;
          thumbImg.alt = item.caption;
        }
      }
      btn.addEventListener("click", function () {
        state.setIndex(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        state.step(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        state.step(1);
      });
    }

    var stageSwipe = attachSwipe(
      stageBtn,
      function () {
        state.step(-1);
      },
      function () {
        state.step(1);
      }
    );

    if (stageBtn) {
      stageBtn.addEventListener("click", function () {
        if (stageSwipe.wasSwiped()) {
          return;
        }
        openLightbox(state);
      });
    }

    figureEl.addEventListener("keydown", function (e) {
      if (isLightboxOpen()) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        state.step(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        state.step(1);
      }
    });

    // Khởi tạo rõ ràng từ ảnh đầu tiên (index 0)
    state.setIndex(0);
  }

  var galleries = document.querySelectorAll(".gallery");
  Array.prototype.forEach.call(galleries, initGallery);

  if (dialog) {
    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        closeLightbox();
      });
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        if (activeGallery) {
          activeGallery.step(-1);
        }
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        if (activeGallery) {
          activeGallery.step(1);
        }
      });
    }

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) {
        closeLightbox();
      }
    });

    dialog.addEventListener("close", function () {
      if (activeGallery && activeGallery.stageBtn) {
        activeGallery.stageBtn.focus();
      }
    });

    attachSwipe(
      lightboxStage || dialog,
      function () {
        if (activeGallery) {
          activeGallery.step(-1);
        }
      },
      function () {
        if (activeGallery) {
          activeGallery.step(1);
        }
      }
    );

    document.addEventListener("keydown", function (e) {
      if (!isLightboxOpen()) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (activeGallery) {
          activeGallery.step(-1);
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (activeGallery) {
          activeGallery.step(1);
        }
      }
    });
  }
})();
