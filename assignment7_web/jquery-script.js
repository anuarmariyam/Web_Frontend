$(document).ready(function () {
  // Task 0 — Setup
  console.log('jQuery is ready!');
  $('#setupStatus').text('jQuery is ready!');

  // Task 1 — Selectors & CSS
  $('#byId').text('Genome Lab');
  $('.byClass').html('<strong>Bioinformatics Node</strong>');
  $('.box').css({ padding: '8px', border: '1px solid #9ddbb8', margin: '6px', display: 'inline-block' });

  $('#changeTextBtn').on('click', function () {
    $('#byId').text('Genome Lab — Pipeline: Sequencing → ML');
    $('.byClass').text('Bioinformatics Node — real-time visualization');
    $('.box').css('background-color', '#c9f7e4');
  });

  // Task 2 — Visibility Methods
  $('#hideBtn').on('click', function () { $('#visPara').hide(); });
  $('#showBtn').on('click', function () { $('#visPara').show(); });
  $('#toggleBtn').on('click', function () { $('#visPara').toggle(); });

  // Task 3 — Fade Methods
  $('#fadeInBtn').on('click', function () { $('#fadeImg').fadeIn(600); });
  $('#fadeOutBtn').on('click', function () { $('#fadeImg').fadeOut(600); });
  $('#fadeToggleBtn').on('click', function () { $('#fadeImg').fadeToggle(600); });

  // Task 4 — Slide Methods
  $('#slideDownBtn').on('click', function () { $('#collapsiblePanel').slideDown(300); });
  $('#slideUpBtn').on('click', function () { $('#collapsiblePanel').slideUp(300); });
  $('#panelToggleBtn').on('click', function () { $('#collapsiblePanel').slideToggle(300); });

  // Task 5 — Add & Remove Elements
  $('#jqAdd').on('click', function () {
    const count = $('#jqItemList li').length + 1;
    $('#jqItemList').append(`<li>Genome Sample ${count} — AI analyzed</li>`);
  });

  $('#jqPrepend').on('click', function () {
    const id = Math.floor(Math.random() * 900 + 100);
    $('#jqItemList').prepend(`<li>🧬 New Sequence ID-${id} — Prepending Data</li>`);
  });

  $('#jqRemove').on('click', function () {
    $('#jqItemList li:last').remove();
  });

  // Task 6 — Modifying Attributes
  // Логика переключения изображения надёжно использует data-orig / data-alt
  $('#changeSrc').on('click', function () {
    const $img = $('#swapImg');
    const orig = $img.attr('data-orig');
    const alt = $img.attr('data-alt');
    const current = $img.attr('src');
    $img.attr('src', current === orig ? alt : orig);
  });

  $('#changeHref').on('click', function () {
    const newHref = 'https://developer.mozilla.org';
    $('#dynLink').attr('href', newHref).text('MDN (changed)');
  });

  // Task 7 — Form Interaction (live)
  $('#jqName').on('input', function () {
    $('#liveName').text($(this).val());
  });
  $('#jqEmail').on('input', function () {
    $('#liveEmail').text($(this).val());
  });

  // Task 8 — Basic Animation
  const $box = $('#animBox');
  $('#basicAnim').on('click', function () {
    $box.stop(true).animate({ width: '140px', height: '140px', left: '60px' }, 600);
  });

  // Task 9 — Sequential Animations
  $('#seqAnim').on('click', function () {
    $box.stop(true).animate({ left: '200px' }, 400)
        .animate({ top: '120px' }, 400)
        .animate({ width: '40px', height: '40px' }, 300)
        .animate({ left: '0px', top: '0px', width: '80px', height: '80px' }, 400);
  });

  // Task 10 — Combined Animation
  $('#combinedAnim').on('click', function () {
    $box.stop(true).animate({ opacity: 0.3, left: '120px', width: '160px', height: '160px' }, 700);
  });
  // Reset animation
  $('#animReset').on('click', function () {
    $box.stop(true).css({ opacity: 1, left: '0px', top: '0px', width: '80px', height: '80px' });
  });

  // Task 11 — Image Gallery (fixed + enhanced)
  // prepare thumbs collection
  const $thumbs = $('.thumb');
  let currentIndex = -1;

  function openLightbox(index) {
    const $t = $thumbs.eq(index);
    const src = $t.attr('data-large');
    const alt = $t.attr('alt') || '';
    const caption = $t.attr('data-caption') || '';

    // fill and show lightbox
    $('#lbImage').css({ opacity: 0, transform: 'scale(0.98)' }).attr('src', src).attr('alt', alt);
    $('#lbCaption').text(caption);
    $('#lightbox').attr('aria-hidden', 'false');

    // visual state for thumbnails
    $thumbs.removeClass('selected').css('opacity', 0.6);
    $t.addClass('selected').css('opacity', 1);

    // when large image loads, smoothly show it
    $('#lbImage').on('load.gallery', function () {
      $(this).css({ transform: 'scale(1)', opacity: 1 });
      $(this).off('load.gallery');
    });

    currentIndex = index;
    // focus close button for accessibility
    $('#lbClose').focus();
  }
  function closeLightbox() {
    $('#lightbox').attr('aria-hidden', 'true');
    $('#lbImage').attr('src', '').attr('alt', '');
    $thumbs.removeClass('selected').css('opacity', 0.95);
    currentIndex = -1;
    $thumbs.first().focus();
  }
  function showPrev() {
    if ($thumbs.length === 0) return;
    if (currentIndex <= 0) currentIndex = $thumbs.length - 1;
    else currentIndex--;
    openLightbox(currentIndex);
  }
  function showNext() {
    if ($thumbs.length === 0) return;
    if (currentIndex >= $thumbs.length - 1) currentIndex = 0;
    else currentIndex++;
    openLightbox(currentIndex);
  }

  // handlers: click with short press effect then open
  $('.thumb').off('click').on('click', function () {
    const $t = $(this);
    const idx = $thumbs.index(this);
    // краткий визуальный эффект (класс .thumb-press должен быть в CSS)
    $t.addClass('thumb-press');
    setTimeout(() => {
      $t.removeClass('thumb-press');
      openLightbox(idx);
    }, 120);
  });
  // keyboard support on thumbnails
  $('.thumb').off('keydown').on('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const $t = $(this);
      const idx = $thumbs.index(this);
      $t.addClass('thumb-press');
      setTimeout(() => {
        $t.removeClass('thumb-press');
        openLightbox(idx);
      }, 120);
    }
  });
  // lightbox controls
  $('#lbClose').on('click', closeLightbox);
  $('#lbPrev').on('click', function (e) { e.stopPropagation(); showPrev(); });
  $('#lbNext').on('click', function (e) { e.stopPropagation(); showNext(); });
  // Toggle thumbnails (fade in/out) — кнопка добавлена в HTML
  $('#thumbsToggle').off('click').on('click', function () {
    $('.gallery-thumbs').fadeToggle(250);
  });
  // click outside to close
  $('#lightbox').on('click', function (e) {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  // keyboard navigation inside lightbox
  $(document).on('keydown.gallery', function (e) {
    if ($('#lightbox').attr('aria-hidden') === 'false') {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }
  });
  // accessibility: make thumbs focusable and role button
  $('.thumb').attr('tabindex', 0).attr('role', 'button');
  $thumbs.css('opacity', 0.95);
});
