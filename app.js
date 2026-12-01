(function () {
  'use strict';

  var CLASS_GROUPS_STORAGE_KEY = 'class_groups_v1';
  var ROSTER_STORAGE_KEY = 'roster_11A7_v1';
  var DELETE_ANIM_MS = 150;

  var DEFAULT_STUDENTS_11A7 = [
    'Lê Nguyễn Huỳnh Anh',
    'Nguyễn Thị Thúy Anh',
    'Nguyễn Tú Vân Anh',
    'Thái Trúc Anh',
    'Phạm Trường Bảo',
    'Cao Chí Cường',
    'Nguyễn Công Cường',
    'Võ Trung Dũng',
    'Trần Quốc Hào',
    'Nguyễn Đặng Diệu Hảo',
    'Nguyễn Văn Khá',
    'Nguyễn Minh Khang',
    'Ngô Lê Quốc Khánh',
    'Lê Nhựt Khương',
    'Trần Trúc Lam',
    'Nguyễn Lê Phương Linh',
    'Võ Lê Minh',
    'Nguyễn Hạo Nam',
    'Cao Vĩnh Nghi',
    'Nguyễn Hoàng Nhân',
    'Nguyễn Thị Thanh Như',
    'Phan Thị Thanh Phúc',
    'Nguyễn Đỗ Như Quỳnh',
    'Phạm Lê Quỳnh',
    'Trần Minh Tân',
    'Trần Nhật Tân',
    'Đặng Thị Ngọc Thảo',
    'Dương Chí Thiện',
    'Phan Thị Mộng Thu',
    'Huỳnh Thùy Trang',
    'Nguyễn Ngọc Bảo Trang',
    'Nguyễn Thị Mai Trang',
    'Trần Thị Thanh Trang',
    'Nguyễn Ngọc Trâm',
    'Nguyễn Thị Ngọc Trâm',
    'Lê Nguyễn Thanh Trúc',
    'Nguyễn Nam Trực',
    'Đặng Thị Tú Uyên',
    'Nguyễn Ngọc Phương Uyên',
    'Đặng Quỳnh Thảo Vy',
    'Ngô Thị Tường Vy',
    'Nguyễn Ngọc Tường Vy',
    'Trần Nguyễn Thảo Vy'
  ];

  var MAX_FRAME_DT = 0.034;
  var MAX_SUBSTEP_H = 1 / 120;

  // Luxurious, cohesive 2-beat Apple water-drop cushion
  var W0_DROPLET = 15.5;
  var ZETA_DROPLET = 0.42;
  var W0_TILT = 15.0;
  var ZETA_TILT = 0.48;

  // #settings-trigger (46x46 refined 3D water drop)
  var TRIGGER_RADIUS_PX = 125;
  var TRIGGER_MAX_PULL_PX = 7.5;
  var TRIGGER_MAX_Z_PX = 5;
  var TRIGGER_MAX_TILT_DEG = 12;

  // #settings-close (32x32 refined pill)
  var CLOSE_RADIUS_PX = 72;
  var CLOSE_MAX_PULL_PX = 4.5;
  var CLOSE_MAX_Z_PX = 3.5;
  var CLOSE_MAX_TILT_DEG = 9;

  // #settings-modal (silky curved launch + subtle hover 3D parallax)
  var MODAL_CLOSE_DURATION_S = 0.34;
  var MODAL_CATCH_TIME_S = 0.275;
  var MODAL_HOVER_HALO_PX = 160;

  // #confirm-dialog (unified 4-plane preserve-3d Liquid Glass floating sheet)
  var CONFIRM_CLOSE_DURATION_S = 0.28;
  var CONFIRM_HOVER_HALO_PX = 140;
  var CONFIRM_BTN_RADIUS_PX = 56;
  var CONFIRM_BTN_MAX_PULL_PX = 2.5;
  var CONFIRM_BTN_MAX_Z_PX = 3.0;
  var CONFIRM_BTN_MAX_TILT_DEG = 7.5;

  // #theme-toggle & .daynight-orb (refined ~1.16x liquid teardrop)
  var THUMB_TRAVEL_PX = 48;
  var W0_THUMB = 18.5;
  var ZETA_THUMB = 0.68;
  var W0_ORB = 19.0;
  var ZETA_ORB = 0.44;

  // Compact borderless cursor glow (#cursor-caustic ONLY, zero circle/lens)
  var W0_CURSOR_CAUSTIC = 26.0;
  var ZETA_CURSOR_CAUSTIC = 0.85;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function fmt(value, digits) {
    var v = Math.abs(value) < 0.0005 ? 0 : value;
    return v.toFixed(digits);
  }

  function foldVietnamese(str) {
    var raw = String(str || '');
    var normalized =
      typeof raw.normalize === 'function' ? raw.normalize('NFD') : raw;
    return normalized
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function focusWithoutScroll(el) {
    if (!el || typeof el.focus !== 'function') return;
    try {
      el.focus({ preventScroll: true });
    } catch (_err) {
      el.focus();
    }
  }

  function stepSpring(state, posKey, velKey, target, w0, zeta, h) {
    var pos = state[posKey];
    var vel = state[velKey];
    var acc = w0 * w0 * (target - pos) - 2 * zeta * w0 * vel;
    vel += acc * h;
    pos += vel * h;
    state[posKey] = pos;
    state[velKey] = vel;
  }

  function createDeleteIconSvg(sizePx) {
    var sz = String(sizePx || 12);
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', sz);
    svg.setAttribute('height', sz);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.3');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    var p1 = document.createElementNS(ns, 'path');
    p1.setAttribute('d', 'M7 7L17 17');
    var p2 = document.createElementNS(ns, 'path');
    p2.setAttribute('d', 'M17 7L7 17');
    svg.appendChild(p1);
    svg.appendChild(p2);
    return svg;
  }

  function createDragHandleSvg() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '12');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 12 16');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    var coords = [
      [4, 4],
      [8, 4],
      [4, 8],
      [8, 8],
      [4, 12],
      [8, 12]
    ];
    for (var i = 0; i < coords.length; i++) {
      var dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', String(coords[i][0]));
      dot.setAttribute('cy', String(coords[i][1]));
      dot.setAttribute('r', '1.15');
      svg.appendChild(dot);
    }
    return svg;
  }

  function init() {
    var root = document.documentElement;
    var topBar = document.querySelector('.top-bar');
    var triggerAura = document.querySelector('.trigger-aura');
    var triggerRipple = document.getElementById('trigger-ripple');
    var settingsTrigger = document.getElementById('settings-trigger');
    var settingsBackdrop = document.getElementById('settings-backdrop');
    var modalRipple = document.getElementById('modal-ripple');
    var settingsModal = document.getElementById('settings-modal');
    var settingsClose = document.getElementById('settings-close');
    var themeStatusText = document.getElementById('theme-status-text');
    var themeToggle = document.getElementById('theme-toggle');
    var daynightThumb = document.querySelector('.daynight-thumb');
    var daynightOrb = document.querySelector('.daynight-orb');
    var cursorStage = document.getElementById('cursor-stage');
    var cursorCaustic = document.getElementById('cursor-caustic');

    var studentSection = document.querySelector('.student-section');
    var studentCountEl = document.getElementById('student-count');
    var studentSearchTrigger = document.getElementById('student-search-trigger');
    var studentSearchPanel = document.getElementById('student-search-panel');
    var studentSearchInput = document.getElementById('student-search-input');
    var studentSearchClear = document.getElementById('student-search-clear');
    var classTabsEl = document.getElementById('class-tabs');
    var classAddTrigger = document.getElementById('class-add-trigger');
    var classAddForm = document.getElementById('class-add-form');
    var classNameInput = document.getElementById('class-name-input');
    var classCancelBtn = document.getElementById('class-cancel-btn');
    var studentAddForm = document.getElementById('student-add-form');
    var studentNameInput = document.getElementById('student-name-input');
    var studentListEl = document.getElementById('student-list');

    var confirmBackdrop = document.getElementById('confirm-backdrop');
    var confirmRipple = document.getElementById('confirm-ripple');
    var confirmDialog = document.getElementById('confirm-dialog');
    var confirmTitleEl = document.getElementById('confirm-title');
    var confirmMessageEl = document.getElementById('confirm-message');
    var confirmCancelBtn = document.getElementById('confirm-cancel-btn');
    var confirmAcceptBtn = document.getElementById('confirm-accept-btn');
    var confirmAcceptLabelSpan =
      confirmAcceptBtn && confirmAcceptBtn.querySelector('span');

    if (settingsTrigger && !settingsTrigger.dataset.morphed) {
      settingsTrigger.dataset.morphed = 'false';
    }

    var gpuManagedNodes = [
      settingsTrigger,
      settingsModal,
      settingsClose,
      themeToggle,
      confirmDialog,
      confirmCancelBtn,
      confirmAcceptBtn,
      cursorCaustic
    ];
    for (var dIdx = 0; dIdx < gpuManagedNodes.length; dIdx++) {
      var dEl = gpuManagedNodes[dIdx];
      if (!dEl) continue;
      dEl.style.translate = 'none';
      dEl.style.scale = 'none';
      dEl.style.rotate = 'none';
      dEl.style.borderRadius = '';
    }

    function getModalState() {
      return settingsModal ? settingsModal.dataset.state || 'closed' : 'closed';
    }

    function isModalOpenOrOpening() {
      var st = getModalState();
      return st === 'open' || st === 'opening';
    }

    /* =====================================================================
       Cached Layout Metrics (ZERO getBoundingClientRect Inside tickPhysics!)
       ===================================================================== */
    var metrics = {
      winW: 1280,
      winH: 800,
      modalCx: 640,
      modalCy: 400,
      modalW: 420,
      modalH: 430,
      trigCx: 43,
      trigCy: 43,
      trigW: 46,
      trigH: 46,
      sx0: 46 / 420,
      sy0: 46 / 430,
      closeCx: 814,
      closeCy: 215,
      switchLeft: 742,
      switchRight: 830,
      switchTop: 255,
      switchBottom: 295,
      switchCx: 786,
      switchCy: 275,
      switchHalfW: 44,
      switchHalfH: 20,
      hasStudentSection: false,
      studentLeft: 0,
      studentRight: 0,
      studentTop: 0,
      studentBottom: 0
    };

    function refreshViewportAndTriggerMetrics() {
      metrics.winW = window.innerWidth || 1280;
      metrics.winH = window.innerHeight || 800;
      metrics.modalCx = metrics.winW / 2;
      metrics.modalCy = metrics.winH / 2;

      var tw = (settingsTrigger && settingsTrigger.offsetWidth) || 46;
      var th = (settingsTrigger && settingsTrigger.offsetHeight) || 46;
      metrics.trigW = tw;
      metrics.trigH = th;

      if (topBar) {
        var tbRect = topBar.getBoundingClientRect();
        metrics.trigCx = tbRect.left + tw / 2;
        metrics.trigCy = tbRect.top + th / 2;
      } else {
        metrics.trigCx = 20 + tw / 2;
        metrics.trigCy = 20 + th / 2;
      }

      metrics.sx0 = clamp(metrics.trigW / metrics.modalW, 0.05, 1);
      metrics.sy0 = clamp(metrics.trigH / metrics.modalH, 0.05, 1);
    }

    function cacheModalUntransformedMetrics() {
      refreshViewportAndTriggerMetrics();
      if (!settingsModal) return;

      var prevTf = settingsModal.style.transform;
      settingsModal.style.transform = 'none';

      var mw = settingsModal.offsetWidth || 420;
      var mh = settingsModal.offsetHeight || 430;
      metrics.modalW = mw;
      metrics.modalH = mh;
      metrics.sx0 = clamp(metrics.trigW / mw, 0.05, 1);
      metrics.sy0 = clamp(metrics.trigH / mh, 0.05, 1);

      if (modalRipple && mh > 0) {
        modalRipple.style.height = mh + 'px';
      }

      if (settingsClose) {
        var prevCloseTf = settingsClose.style.transform;
        settingsClose.style.transform = 'none';
        var cr = settingsClose.getBoundingClientRect();
        if (cr.width > 0 && cr.height > 0) {
          metrics.closeCx = cr.left + cr.width / 2;
          metrics.closeCy = cr.top + cr.height / 2;
        }
        settingsClose.style.transform = prevCloseTf;
      }

      if (themeToggle) {
        var prevSwTf = themeToggle.style.transform;
        themeToggle.style.transform = 'none';
        var sr = themeToggle.getBoundingClientRect();
        if (sr.width > 0 && sr.height > 0) {
          metrics.switchLeft = sr.left;
          metrics.switchRight = sr.right;
          metrics.switchTop = sr.top;
          metrics.switchBottom = sr.bottom;
          metrics.switchCx = sr.left + sr.width / 2;
          metrics.switchCy = sr.top + sr.height / 2;
          metrics.switchHalfW = sr.width / 2;
          metrics.switchHalfH = sr.height / 2;
        }
        themeToggle.style.transform = prevSwTf;
      }

      if (studentSection) {
        var sRect = studentSection.getBoundingClientRect();
        if (sRect.width > 0 && sRect.height > 0) {
          metrics.hasStudentSection = true;
          metrics.studentLeft = sRect.left;
          metrics.studentRight = sRect.right;
          metrics.studentTop = sRect.top;
          metrics.studentBottom = sRect.bottom;
        }
      }

      settingsModal.style.transform = prevTf;
    }

    refreshViewportAndTriggerMetrics();

    var resizeTimerId = null;
    window.addEventListener(
      'resize',
      function () {
        if (resizeTimerId !== null) window.clearTimeout(resizeTimerId);
        resizeTimerId = window.setTimeout(function () {
          resizeTimerId = null;
          if (isModalOpenOrOpening()) {
            cacheModalUntransformedMetrics();
          } else {
            refreshViewportAndTriggerMetrics();
          }
          if (isConfirmOpenOrOpening()) {
            cacheFloatingWindowMetrics(confirmWin);
          }
        }, 60);
      },
      { passive: true }
    );

    /* =====================================================================
       Multi-Class Groups & 120fps Drag-and-Drop Student Roster Manager
       ===================================================================== */
    var nextStudentUid = 1;
    var nextGroupUid = 1;

    var dragState = {
      mode: 'idle', // 'idle' | 'armed' | 'dragging'
      pointerId: null,
      pointerType: 'mouse',
      draggedLi: null,
      rows: [],
      numSpans: [],
      fromIndex: -1,
      toIndex: -1,
      startY: 0,
      clientY: 0,
      startScrollTop: 0,
      rowStride: 38,
      listRect: null,
      autoScrollStep: 0,
      autoScrollRafId: null
    };

    function sanitizeStudentNamesArray(arr) {
      var list = [];
      for (var i = 0; i < arr.length; i++) {
        if (typeof arr[i] === 'string') {
          var clean = arr[i].replace(/\s+/g, ' ').trim();
          if (clean) {
            list.push({ id: nextStudentUid++, name: clean });
          }
        }
      }
      return list;
    }

    function loadClassGroupsState() {
      try {
        var rawGroups = window.localStorage.getItem(CLASS_GROUPS_STORAGE_KEY);
        if (rawGroups !== null) {
          var parsedGroups = JSON.parse(rawGroups);
          if (
            parsedGroups &&
            Array.isArray(parsedGroups.groups) &&
            parsedGroups.groups.length > 0
          ) {
            var groups = [];
            for (var i = 0; i < parsedGroups.groups.length; i++) {
              var g = parsedGroups.groups[i];
              if (!g || typeof g.name !== 'string') continue;
              var gName = g.name.replace(/\s+/g, ' ').trim();
              if (!gName) continue;
              var gId =
                typeof g.id === 'string' && g.id.trim()
                  ? g.id.trim()
                  : 'cls_' + (++nextGroupUid);
              var sArr = Array.isArray(g.students)
                ? sanitizeStudentNamesArray(g.students)
                : [];
              groups.push({ id: gId, name: gName, students: sArr });
            }
            if (groups.length > 0) {
              var activeId = parsedGroups.activeGroupId;
              var hasActive = false;
              for (var m = 0; m < groups.length; m++) {
                if (groups[m].id === activeId) {
                  hasActive = true;
                  break;
                }
              }
              return {
                activeGroupId: hasActive ? activeId : groups[0].id,
                groups: groups
              };
            }
          }
        }
      } catch (_err) {
        // Fallback to legacy key or default 11A7
      }

      // Migrate legacy 'roster_11A7_v1' if present, else seed default 43-student 11A7
      var legacyStudents = null;
      try {
        var rawLegacy = window.localStorage.getItem(ROSTER_STORAGE_KEY);
        if (rawLegacy !== null) {
          var parsedLegacy = JSON.parse(rawLegacy);
          if (Array.isArray(parsedLegacy)) {
            legacyStudents = sanitizeStudentNamesArray(parsedLegacy);
          }
        }
      } catch (_err) {
        legacyStudents = null;
      }

      var seedStudents =
        legacyStudents !== null
          ? legacyStudents
          : sanitizeStudentNamesArray(DEFAULT_STUDENTS_11A7);

      return {
        activeGroupId: '11a7',
        groups: [
          {
            id: '11a7',
            name: '11A7',
            students: seedStudents
          }
        ]
      };
    }

    var classState = loadClassGroupsState();

    function getActiveGroup() {
      for (var i = 0; i < classState.groups.length; i++) {
        if (classState.groups[i].id === classState.activeGroupId) {
          return classState.groups[i];
        }
      }
      if (classState.groups.length === 0) {
        classState.groups.push({
          id: '11a7',
          name: '11A7',
          students: sanitizeStudentNamesArray(DEFAULT_STUDENTS_11A7)
        });
      }
      classState.activeGroupId = classState.groups[0].id;
      return classState.groups[0];
    }

    function saveClassGroupsState() {
      var payload = {
        activeGroupId: classState.activeGroupId,
        groups: []
      };
      for (var i = 0; i < classState.groups.length; i++) {
        var g = classState.groups[i];
        var plain = [];
        for (var k = 0; k < g.students.length; k++) {
          plain.push(g.students[k].name);
        }
        payload.groups.push({
          id: g.id,
          name: g.name,
          students: plain
        });
      }
      try {
        window.localStorage.setItem(
          CLASS_GROUPS_STORAGE_KEY,
          JSON.stringify(payload)
        );
      } catch (_err) {
        // Ignore storage errors
      }
    }

    function updateStudentCountLabel() {
      var group = getActiveGroup();
      if (studentCountEl && group) {
        studentCountEl.textContent =
          group.name + ' · ' + group.students.length + ' học sinh';
      }
      if (studentListEl && group) {
        studentListEl.setAttribute(
          'aria-label',
          'Danh sách học sinh lớp ' + group.name
        );
      }
    }

    function renderClassTabs(scrollToActive) {
      if (!classTabsEl) return;
      var activeGroup = getActiveGroup();
      var canDeleteGroup = classState.groups.length > 1;
      var frag = document.createDocumentFragment();
      var activePillEl = null;

      for (var i = 0; i < classState.groups.length; i++) {
        var g = classState.groups[i];
        var isActive = g.id === activeGroup.id;

        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'class-pill' + (isActive ? ' is-active' : '');
        pill.setAttribute('role', 'tab');
        pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
        pill.setAttribute('data-group-id', g.id);

        var labelSpan = document.createElement('span');
        labelSpan.className = 'class-pill-label';
        labelSpan.textContent = g.name;
        pill.appendChild(labelSpan);

        if (canDeleteGroup && isActive) {
          var delSpan = document.createElement('span');
          delSpan.className = 'class-pill-delete';
          delSpan.setAttribute('role', 'button');
          delSpan.setAttribute('tabindex', '0');
          delSpan.setAttribute('data-delete-group-id', g.id);
          delSpan.setAttribute('aria-label', 'Xóa nhóm ' + g.name);
          delSpan.appendChild(createDeleteIconSvg(10));
          pill.appendChild(delSpan);
        }

        if (isActive) activePillEl = pill;
        frag.appendChild(pill);
      }

      classTabsEl.textContent = '';
      classTabsEl.appendChild(frag);

      if (scrollToActive && activePillEl) {
        if (typeof activePillEl.scrollIntoView === 'function') {
          try {
            activePillEl.scrollIntoView({
              block: 'nearest',
              inline: 'nearest'
            });
          } catch (_err) {
            classTabsEl.scrollLeft = classTabsEl.scrollWidth;
          }
        } else {
          classTabsEl.scrollLeft = classTabsEl.scrollWidth;
        }
      }
    }

    /* ----- Single-Slot Mutual-Exclusion Action Bar ('student' | 'class' | 'search') ----- */
    var actionMode = 'student';
    var searchQuery = '';

    function isSearchFiltered() {
      return searchQuery.replace(/\s+/g, ' ').trim() !== '';
    }

    function isClassAddFormOpen() {
      return actionMode === 'class';
    }

    function isStudentSearchOpen() {
      return actionMode === 'search';
    }

    function setElementSlotOpen(el, open) {
      if (!el) return;
      if (open) {
        el.hidden = false;
        el.removeAttribute('hidden');
        el.dataset.open = 'true';
      } else {
        el.hidden = true;
        el.setAttribute('hidden', '');
        el.dataset.open = 'false';
      }
    }

    function syncSearchClearButton() {
      if (!studentSearchClear) return;
      if (actionMode === 'search') {
        studentSearchClear.hidden = false;
        studentSearchClear.removeAttribute('hidden');
        var hasVal = Boolean(
          studentSearchInput && studentSearchInput.value.length > 0
        );
        studentSearchClear.setAttribute(
          'aria-label',
          hasVal ? 'Xóa từ khóa tìm kiếm' : 'Đóng tìm kiếm'
        );
      } else {
        studentSearchClear.hidden = true;
        studentSearchClear.setAttribute('hidden', '');
        studentSearchClear.setAttribute('aria-label', 'Xóa từ khóa tìm kiếm');
      }
    }

    function setActionMode(mode, options) {
      var nextMode =
        mode === 'class' || mode === 'search' ? mode : 'student';
      var skipFocus = Boolean(options && options.skipFocus);
      var skipMetrics = Boolean(options && options.skipMetrics);

      cancelOrFinishStudentDrag(true);

      var leavingSearch = actionMode === 'search' && nextMode !== 'search';
      var hadSearchValue =
        searchQuery !== '' ||
        Boolean(studentSearchInput && studentSearchInput.value !== '');

      actionMode = nextMode;

      if (nextMode !== 'class' && classNameInput) {
        classNameInput.value = '';
      }

      if (nextMode !== 'search' && (leavingSearch || hadSearchValue)) {
        searchQuery = '';
        if (studentSearchInput) {
          studentSearchInput.value = '';
        }
        renderActiveGroupStudents(false);
      }

      setElementSlotOpen(studentAddForm, nextMode === 'student');
      setElementSlotOpen(classAddForm, nextMode === 'class');
      setElementSlotOpen(studentSearchPanel, nextMode === 'search');

      if (classAddTrigger) {
        classAddTrigger.setAttribute(
          'aria-expanded',
          nextMode === 'class' ? 'true' : 'false'
        );
      }
      if (studentSearchTrigger) {
        studentSearchTrigger.setAttribute(
          'aria-expanded',
          nextMode === 'search' ? 'true' : 'false'
        );
      }

      syncSearchClearButton();

      if (!skipFocus) {
        if (nextMode === 'class') {
          focusWithoutScroll(classNameInput);
        } else if (nextMode === 'search') {
          focusWithoutScroll(studentSearchInput);
        } else {
          focusWithoutScroll(studentNameInput);
        }
      }

      if (!skipMetrics && isModalOpenOrOpening()) {
        cacheModalUntransformedMetrics();
      }
    }

    function createEmptyStudentItem() {
      var emptyLi = document.createElement('li');
      emptyLi.className = 'student-empty';
      emptyLi.textContent = 'Chưa có học sinh — nhập tên ở trên để thêm.';
      return emptyLi;
    }

    function createNoMatchStudentItem() {
      var emptyLi = document.createElement('li');
      emptyLi.className = 'student-empty';
      emptyLi.textContent = 'Không tìm thấy học sinh phù hợp.';
      return emptyLi;
    }

    function doesStudentMatchQuery(
      studentObj,
      realIndex,
      trimmedQuery,
      foldedQuery
    ) {
      if (!trimmedQuery) return true;
      if (foldVietnamese(studentObj.name).indexOf(foldedQuery) !== -1) {
        return true;
      }
      if (String(realIndex + 1).indexOf(trimmedQuery) !== -1) {
        return true;
      }
      return false;
    }

    function buildStudentRowElement(studentObj, indexZeroBased) {
      var li = document.createElement('li');
      li.className = 'student-item';
      li.setAttribute('data-student-id', String(studentObj.id));
      li.setAttribute('data-real-index', String(indexZeroBased));

      var handleSpan = document.createElement('span');
      handleSpan.className = 'student-drag-handle';
      handleSpan.setAttribute('aria-hidden', 'true');
      handleSpan.appendChild(createDragHandleSvg());

      var numSpan = document.createElement('span');
      numSpan.className = 'student-num';
      numSpan.textContent = String(indexZeroBased + 1);

      var nameSpan = document.createElement('span');
      nameSpan.className = 'student-name';
      nameSpan.textContent = studentObj.name;

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'student-delete-btn';
      delBtn.setAttribute('data-delete-index', String(indexZeroBased));
      delBtn.setAttribute('aria-label', 'Xóa ' + studentObj.name);
      delBtn.appendChild(createDeleteIconSvg(12));

      li.appendChild(handleSpan);
      li.appendChild(numSpan);
      li.appendChild(nameSpan);
      li.appendChild(delBtn);
      return li;
    }

    function renumberActiveStudentRows() {
      if (!studentListEl) return;
      var group = getActiveGroup();
      var idToIndex = {};
      if (group && group.students) {
        for (var g = 0; g < group.students.length; g++) {
          idToIndex[group.students[g].id] = g;
        }
      }

      var items = studentListEl.children;
      var fallbackNum = 0;
      for (var i = 0; i < items.length; i++) {
        var li = items[i];
        if (!li.classList || !li.classList.contains('student-item')) continue;
        if (li.classList.contains('is-removing')) continue;
        var uid = Number(li.getAttribute('data-student-id'));
        var realIdx = Object.prototype.hasOwnProperty.call(idToIndex, uid)
          ? idToIndex[uid]
          : fallbackNum;
        li.setAttribute('data-real-index', String(realIdx));
        var numSpan = li.querySelector('.student-num');
        if (numSpan) {
          numSpan.textContent = String(realIdx + 1);
        }
        var delBtn = li.querySelector('.student-delete-btn');
        if (delBtn) {
          delBtn.setAttribute('data-delete-index', String(realIdx));
        }
        fallbackNum++;
      }
    }

    function renderActiveGroupStudents(resetScroll) {
      if (!studentListEl) return;
      var group = getActiveGroup();
      var list = group.students;
      var trimmedQuery = searchQuery.replace(/\s+/g, ' ').trim();
      var isFiltered = trimmedQuery.length > 0;
      var foldedQuery = isFiltered ? foldVietnamese(trimmedQuery) : '';
      var frag = document.createDocumentFragment();

      studentListEl.dataset.filtered = isFiltered ? 'true' : 'false';

      if (list.length === 0 && !isFiltered) {
        frag.appendChild(createEmptyStudentItem());
      } else if (isFiltered) {
        var matchCount = 0;
        for (var i = 0; i < list.length; i++) {
          if (doesStudentMatchQuery(list[i], i, trimmedQuery, foldedQuery)) {
            frag.appendChild(buildStudentRowElement(list[i], i));
            matchCount++;
          }
        }
        if (matchCount === 0) {
          frag.appendChild(createNoMatchStudentItem());
        }
      } else {
        for (var k = 0; k < list.length; k++) {
          frag.appendChild(buildStudentRowElement(list[k], k));
        }
      }

      studentListEl.textContent = '';
      studentListEl.appendChild(frag);
      if (resetScroll) {
        studentListEl.scrollTop = 0;
      }
      updateStudentCountLabel();
    }

    /* ----- 120fps Pointer Drag-and-Drop Reordering Engine ----- */
    function stopDragAutoScroll() {
      dragState.autoScrollStep = 0;
      if (dragState.autoScrollRafId !== null) {
        window.cancelAnimationFrame(dragState.autoScrollRafId);
        dragState.autoScrollRafId = null;
      }
    }

    function updateDragPosition() {
      if (dragState.mode !== 'dragging' || !studentListEl) return;

      var rows = dragState.rows;
      var fromIdx = dragState.fromIndex;
      var stride = dragState.rowStride;
      var scrollDelta = studentListEl.scrollTop - dragState.startScrollTop;
      var rawDeltaY = dragState.clientY - dragState.startY + scrollDelta;

      var minDelta = -fromIdx * stride - 6;
      var maxDelta = (rows.length - 1 - fromIdx) * stride + 6;
      var clampedDeltaY = clamp(rawDeltaY, minDelta, maxDelta);

      if (dragState.draggedLi) {
        dragState.draggedLi.style.transform =
          'translate3d(0px, ' + fmt(clampedDeltaY, 1) + 'px, 0px) scale(0.995)';
      }

      var toIdx = clamp(
        Math.round(fromIdx + clampedDeltaY / stride),
        0,
        rows.length - 1
      );
      dragState.toIndex = toIdx;

      for (var i = 0; i < rows.length; i++) {
        var visualSlot = i;
        if (i === fromIdx) {
          visualSlot = toIdx;
        } else {
          var shiftPx = 0;
          if (toIdx <= i && i < fromIdx) {
            shiftPx = stride;
            visualSlot = i + 1;
          } else if (fromIdx < i && i <= toIdx) {
            shiftPx = -stride;
            visualSlot = i - 1;
          }
          rows[i].style.transform = shiftPx
            ? 'translate3d(0px, ' + fmt(shiftPx, 1) + 'px, 0px)'
            : '';
        }

        var numEl = dragState.numSpans[i];
        if (numEl) {
          var desiredNum = String(visualSlot + 1);
          if (numEl.textContent !== desiredNum) {
            numEl.textContent = desiredNum;
          }
        }
      }
    }

    function tickDragAutoScroll() {
      if (
        dragState.mode !== 'dragging' ||
        !studentListEl ||
        dragState.autoScrollStep === 0
      ) {
        dragState.autoScrollRafId = null;
        return;
      }

      var prevScroll = studentListEl.scrollTop;
      var maxScroll = Math.max(
        0,
        (studentListEl.scrollHeight || 0) - (studentListEl.clientHeight || 0)
      );
      var nextScroll = clamp(prevScroll + dragState.autoScrollStep, 0, maxScroll);
      studentListEl.scrollTop = nextScroll;

      updateDragPosition();

      if (Math.abs(nextScroll - prevScroll) < 0.1) {
        dragState.autoScrollRafId = null;
        return;
      }

      dragState.autoScrollRafId =
        window.requestAnimationFrame(tickDragAutoScroll);
    }

    function updateDragAutoScroll() {
      if (dragState.mode !== 'dragging' || !dragState.listRect || !studentListEl) {
        stopDragAutoScroll();
        return;
      }

      var topZone = dragState.listRect.top + 32;
      var bottomZone = dragState.listRect.bottom - 32;
      var step = 0;

      if (dragState.clientY < topZone && studentListEl.scrollTop > 0) {
        var upRatio = clamp((topZone - dragState.clientY) / 36, 0.15, 1);
        step = -(1.5 + upRatio * 5.5);
      } else if (dragState.clientY > bottomZone) {
        var maxScroll = Math.max(
          0,
          (studentListEl.scrollHeight || 0) - (studentListEl.clientHeight || 0)
        );
        if (studentListEl.scrollTop < maxScroll) {
          var downRatio = clamp((dragState.clientY - bottomZone) / 36, 0.15, 1);
          step = 1.5 + downRatio * 5.5;
        }
      }

      dragState.autoScrollStep = step;
      if (step !== 0 && dragState.autoScrollRafId === null) {
        dragState.autoScrollRafId =
          window.requestAnimationFrame(tickDragAutoScroll);
      } else if (step === 0) {
        stopDragAutoScroll();
      }
    }

    function engageStudentDrag() {
      if (!studentListEl || !dragState.draggedLi || isSearchFiltered()) {
        dragState.mode = 'idle';
        dragState.draggedLi = null;
        return;
      }

      var allRows = Array.prototype.slice.call(
        studentListEl.querySelectorAll('.student-item')
      );
      var activeRows = [];
      for (var r = 0; r < allRows.length; r++) {
        if (!allRows[r].classList.contains('is-removing')) {
          activeRows.push(allRows[r]);
        }
      }

      var fromIdx = activeRows.indexOf(dragState.draggedLi);
      if (fromIdx === -1 || activeRows.length < 2) {
        dragState.mode = 'idle';
        dragState.draggedLi = null;
        return;
      }

      var stride = 38;
      if (activeRows.length >= 2) {
        var r0 = activeRows[0].getBoundingClientRect();
        var r1 = activeRows[1].getBoundingClientRect();
        if (r1.top - r0.top > 8) {
          stride = r1.top - r0.top;
        } else if (
          activeRows[1].offsetTop &&
          activeRows[1].offsetTop - activeRows[0].offsetTop > 8
        ) {
          stride = activeRows[1].offsetTop - activeRows[0].offsetTop;
        } else if (activeRows[0].offsetHeight > 8) {
          stride = activeRows[0].offsetHeight + 3;
        }
      }

      var numSpans = [];
      for (var k = 0; k < activeRows.length; k++) {
        numSpans.push(activeRows[k].querySelector('.student-num'));
      }

      dragState.mode = 'dragging';
      dragState.rows = activeRows;
      dragState.numSpans = numSpans;
      dragState.fromIndex = fromIdx;
      dragState.toIndex = fromIdx;
      dragState.startScrollTop = studentListEl.scrollTop || 0;
      dragState.rowStride = stride;
      dragState.listRect = studentListEl.getBoundingClientRect();

      studentListEl.classList.add('is-reordering');
      dragState.draggedLi.classList.add('is-dragging');
      for (var n = 0; n < activeRows.length; n++) {
        if (n !== fromIdx) {
          activeRows[n].classList.add('is-neighbour-shifting');
        }
      }

      if (
        dragState.pointerId !== null &&
        typeof dragState.draggedLi.setPointerCapture === 'function'
      ) {
        try {
          dragState.draggedLi.setPointerCapture(dragState.pointerId);
        } catch (_err) {
          // Ignore synthetic pointer capture errors
        }
      }

      updateDragPosition();
      updateDragAutoScroll();
    }

    function cancelOrFinishStudentDrag(cancelled) {
      if (dragState.mode === 'idle') return;

      var wasDragging = dragState.mode === 'dragging';
      var draggedLi = dragState.draggedLi;
      var ptrId = dragState.pointerId;
      var rows = dragState.rows;
      var fromIdx = dragState.fromIndex;
      var toIdx = dragState.toIndex;

      stopDragAutoScroll();
      dragState.mode = 'idle';
      dragState.pointerId = null;
      dragState.draggedLi = null;
      dragState.rows = [];
      dragState.numSpans = [];

      if (!wasDragging) return;

      if (
        draggedLi &&
        ptrId !== null &&
        typeof draggedLi.releasePointerCapture === 'function'
      ) {
        try {
          draggedLi.releasePointerCapture(ptrId);
        } catch (_err) {
          // Ignore
        }
      }

      if (studentListEl) {
        studentListEl.classList.remove('is-reordering');
      }

      for (var i = 0; i < rows.length; i++) {
        rows[i].classList.remove('is-dragging');
        rows[i].classList.remove('is-neighbour-shifting');
        rows[i].style.transform = '';
      }

      var group = getActiveGroup();
      if (
        !cancelled &&
        group &&
        fromIdx >= 0 &&
        toIdx >= 0 &&
        fromIdx < group.students.length &&
        toIdx < group.students.length &&
        fromIdx !== toIdx
      ) {
        var moved = group.students.splice(fromIdx, 1)[0];
        group.students.splice(toIdx, 0, moved);
        saveClassGroupsState();
        renderActiveGroupStudents(false);
      } else {
        renumberActiveStudentRows();
      }
    }

    renderClassTabs(false);
    renderActiveGroupStudents(false);
    setActionMode('student', { skipFocus: true, skipMetrics: true });

    /* =====================================================================
       Reusable 4-Plane `preserve-3d` Floating Window Controller & Confirm Sheet
       ===================================================================== */
    function createFloatingWindow3D(cfg) {
      return {
        backdropEl: cfg.backdropEl,
        windowEl: cfg.windowEl,
        rippleEl: cfg.rippleEl,
        defaultW: cfg.defaultW || 336,
        defaultH: cfg.defaultH || 158,
        closeDurationS: cfg.closeDurationS || CONFIRM_CLOSE_DURATION_S,
        hoverHaloPx: cfg.hoverHaloPx || CONFIRM_HOVER_HALO_PX,
        maxRotY: cfg.maxRotY || 4.5,
        maxRotX: cfg.maxRotX || 3.8,
        hoverZ: cfg.hoverZ || 4.0,
        innerParallaxPx: cfg.innerParallaxPx || 2.0,
        activeRippleAnim: null,
        atRest: true,
        cx: 640,
        cy: 400,
        w: cfg.defaultW || 336,
        h: cfg.defaultH || 158,
        sx0: 28 / (cfg.defaultW || 336),
        sy0: 28 / (cfg.defaultH || 158),
        originDx: 0,
        originDy: 24,
        closeMode: 'suckback',
        x: 0,
        vx: 0,
        y: 0,
        vy: 0,
        z: 0,
        vz: 0,
        morph: 1,
        vmorph: 0,
        u: 0,
        vu: 0,
        rotX: 0,
        vrotX: 0,
        rotY: 0,
        vrotY: 0,
        rotZ: 0,
        vrotZ: 0,
        openElapsed: 0,
        rippleFired: true,
        closeElapsed: 0,
        closeStartX: 0,
        closeStartY: 0,
        closeStartZ: 0,
        closeStartMorph: 1,
        closeStartRotX: 0,
        closeStartRotY: 0,
        lastDropAlpha: '1',
        lastInnerX: '0px',
        lastInnerY: '0px',
        cancelCx: 564,
        cancelCy: 444,
        cancelHw: 72,
        cancelHh: 19,
        acceptCx: 716,
        acceptCy: 444,
        acceptHw: 72,
        acceptHh: 19
      };
    }

    function fireFloatingWindowRipple(winState, strength) {
      var ripEl = winState.rippleEl;
      if (!ripEl || typeof ripEl.animate !== 'function') return;
      if (winState.activeRippleAnim) {
        try {
          winState.activeRippleAnim.cancel();
        } catch (_err) {
          // Ignore
        }
        winState.activeRippleAnim = null;
      }

      var alpha = clamp(0.44 * (strength || 1), 0.14, 0.66);
      try {
        var anim = ripEl.animate(
          [
            {
              transform: 'scale3d(0.97, 0.96, 1)',
              opacity: alpha
            },
            {
              transform: 'scale3d(1.10, 1.18, 1)',
              opacity: 0
            }
          ],
          {
            duration: 520,
            easing: 'cubic-bezier(0.18, 1, 0.32, 1)',
            composite: 'replace'
          }
        );
        winState.activeRippleAnim = anim;
        anim.onfinish = function () {
          if (winState.activeRippleAnim === anim) {
            winState.activeRippleAnim = null;
          }
        };
      } catch (_err) {
        // Ignore WAAPI errors
      }
    }

    function setFloatingWindowVars(winState, dropAlpha, innerX, innerY) {
      var el = winState.windowEl;
      if (!el) return;

      var alphaStr =
        dropAlpha === null || dropAlpha === undefined || dropAlpha >= 0.999
          ? '1'
          : fmt(clamp(dropAlpha, 0, 1), 3);
      if (winState.lastDropAlpha !== alphaStr) {
        winState.lastDropAlpha = alphaStr;
        el.style.setProperty('--drop-alpha', alphaStr);
      }

      var ixStr =
        !innerX || Math.abs(innerX) < 0.02 ? '0px' : fmt(innerX, 2) + 'px';
      var iyStr =
        !innerY || Math.abs(innerY) < 0.02 ? '0px' : fmt(innerY, 2) + 'px';

      if (winState.lastInnerX !== ixStr) {
        winState.lastInnerX = ixStr;
        el.style.setProperty('--inner-x', ixStr);
      }
      if (winState.lastInnerY !== iyStr) {
        winState.lastInnerY = iyStr;
        el.style.setProperty('--inner-y', iyStr);
      }
    }

    function renderFloatingWindow3D(winState, dropAlpha, innerX, innerY) {
      var el = winState.windowEl;
      if (!el) return;
      winState.atRest = false;

      var mClamped = clamp(winState.morph, 0, 1);
      var baseSx = winState.sx0 + (1 - winState.sx0) * mClamped;
      var baseSy = winState.sy0 + (1 - winState.sy0) * mClamped;

      var dropSx = clamp(1 + winState.u, 0.88, 1.135);
      var dropSy = clamp(1 / dropSx, 0.88, 1.135);

      var finalSx = baseSx * dropSx;
      var finalSy = baseSy * dropSy;

      el.style.transform =
        'translate3d(' +
        fmt(winState.x, 2) +
        'px, ' +
        fmt(winState.y, 2) +
        'px, ' +
        fmt(winState.z, 2) +
        'px) rotateX(' +
        fmt(winState.rotX, 2) +
        'deg) rotateY(' +
        fmt(winState.rotY, 2) +
        'deg) rotateZ(' +
        fmt(winState.rotZ, 2) +
        'deg) scale3d(' +
        fmt(finalSx, 4) +
        ', ' +
        fmt(finalSy, 4) +
        ', 1)';

      setFloatingWindowVars(winState, dropAlpha, innerX, innerY);
    }

    function resetFloatingWindowClosedDOM(winState) {
      var el = winState.windowEl;
      if (!el) return;
      winState.x = 0;
      winState.vx = 0;
      winState.y = 0;
      winState.vy = 0;
      winState.z = 0;
      winState.vz = 0;
      winState.morph = 1;
      winState.vmorph = 0;
      winState.u = 0;
      winState.vu = 0;
      winState.rotX = 0;
      winState.vrotX = 0;
      winState.rotY = 0;
      winState.vrotY = 0;
      winState.rotZ = 0;
      winState.vrotZ = 0;
      winState.openElapsed = 0;
      winState.closeElapsed = 0;

      el.style.transform = '';
      el.style.opacity = '';
      setFloatingWindowVars(winState, 1, 0, 0);
      winState.atRest = true;
    }

    function cacheFloatingWindowMetrics(winState) {
      refreshViewportAndTriggerMetrics();
      winState.cx = metrics.modalCx;
      winState.cy = metrics.modalCy;

      var el = winState.windowEl;
      if (!el) return;

      var prevTf = el.style.transform;
      el.style.transform = 'none';

      var cw = el.offsetWidth || winState.defaultW;
      var ch = el.offsetHeight || winState.defaultH;
      winState.w = cw;
      winState.h = ch;

      if (winState.rippleEl && cw > 0 && ch > 0) {
        winState.rippleEl.style.width = cw + 'px';
        winState.rippleEl.style.height = ch + 'px';
      }

      if (el === confirmDialog) {
        if (confirmCancelBtn) {
          var prevCancelTf = confirmCancelBtn.style.transform;
          confirmCancelBtn.style.transform = 'none';
          var ccr = confirmCancelBtn.getBoundingClientRect();
          if (ccr.width > 0 && ccr.height > 0) {
            winState.cancelCx = ccr.left + ccr.width / 2;
            winState.cancelCy = ccr.top + ccr.height / 2;
            winState.cancelHw = ccr.width / 2;
            winState.cancelHh = ccr.height / 2;
          }
          confirmCancelBtn.style.transform = prevCancelTf;
        }
        if (confirmAcceptBtn) {
          var prevAcceptTf = confirmAcceptBtn.style.transform;
          confirmAcceptBtn.style.transform = 'none';
          var car = confirmAcceptBtn.getBoundingClientRect();
          if (car.width > 0 && car.height > 0) {
            winState.acceptCx = car.left + car.width / 2;
            winState.acceptCy = car.top + car.height / 2;
            winState.acceptHw = car.width / 2;
            winState.acceptHh = car.height / 2;
          }
          confirmAcceptBtn.style.transform = prevAcceptTf;
        }
      }

      el.style.transform = prevTf;
    }

    var confirmWin = createFloatingWindow3D({
      backdropEl: confirmBackdrop,
      windowEl: confirmDialog,
      rippleEl: confirmRipple,
      defaultW: 336,
      defaultH: 158,
      closeDurationS: CONFIRM_CLOSE_DURATION_S,
      hoverHaloPx: CONFIRM_HOVER_HALO_PX,
      maxRotY: 4.5,
      maxRotX: 3.8,
      hoverZ: 4.0,
      innerParallaxPx: 2.0
    });

    var pendingConfirmFn = null;
    var confirmTriggerEl = null;
    var confirmAfterFocusMode = 'student';
    var pointerStartedInConfirm = false;

    function getConfirmState() {
      return confirmDialog ? confirmDialog.dataset.state || 'closed' : 'closed';
    }

    function isConfirmOpenOrOpening() {
      var st = getConfirmState();
      return st === 'opening' || st === 'open';
    }

    function isConfirmActive() {
      var st = getConfirmState();
      return st === 'opening' || st === 'open' || st === 'closing';
    }

    function forceCloseConfirmImmediate() {
      pendingConfirmFn = null;
      confirmTriggerEl = null;
      pointerStartedInConfirm = false;
      if (confirmBackdrop) {
        confirmBackdrop.dataset.state = 'closed';
        confirmBackdrop.setAttribute('aria-hidden', 'true');
      }
      if (confirmDialog) {
        confirmDialog.dataset.state = 'closed';
      }
      resetFloatingWindowClosedDOM(confirmWin);
      if (confirmCancelDrop) {
        confirmCancelDrop.pressed = false;
        resetButtonDropletDOM(confirmCancelDrop, false);
      }
      if (confirmAcceptDrop) {
        confirmAcceptDrop.pressed = false;
        resetButtonDropletDOM(confirmAcceptDrop, false);
      }
    }

    function openConfirmDialog(opts) {
      if (!confirmBackdrop || !confirmDialog) {
        if (opts && typeof opts.onConfirm === 'function') {
          opts.onConfirm();
        }
        return;
      }

      cancelOrFinishStudentDrag(true);

      if (confirmTitleEl) {
        confirmTitleEl.textContent = (opts && opts.title) || 'Xác nhận xóa';
      }
      if (confirmMessageEl) {
        confirmMessageEl.textContent = (opts && opts.message) || '';
      }
      var labelText = (opts && opts.confirmLabel) || 'Xóa';
      if (confirmAcceptLabelSpan) {
        confirmAcceptLabelSpan.textContent = labelText;
      } else if (confirmAcceptBtn) {
        confirmAcceptBtn.textContent = labelText;
      }

      var trigEl =
        (opts && opts.triggerEl) || document.activeElement || null;
      pendingConfirmFn = (opts && opts.onConfirm) || null;
      confirmTriggerEl = trigEl;
      confirmAfterFocusMode = (opts && opts.afterFocusMode) || 'student';
      pointerStartedInConfirm = false;

      // Measure triggerEl BEFORE setting data-state="opening"
      refreshViewportAndTriggerMetrics();
      var originCx = metrics.modalCx;
      var originCy = metrics.modalCy + 24;
      var trigW = 28;
      var trigH = 28;
      if (trigEl && typeof trigEl.getBoundingClientRect === 'function') {
        var tr = trigEl.getBoundingClientRect();
        if (tr && (tr.width > 0 || tr.height > 0)) {
          originCx = tr.left + tr.width / 2;
          originCy = tr.top + tr.height / 2;
          trigW = tr.width;
          trigH = tr.height;
        }
      }

      var originDx = originCx - metrics.modalCx;
      var originDy = originCy - metrics.modalCy;

      confirmBackdrop.dataset.state = 'open';
      confirmBackdrop.setAttribute('aria-hidden', 'false');
      confirmDialog.dataset.state = 'opening';

      cacheFloatingWindowMetrics(confirmWin);

      confirmWin.originDx = originDx;
      confirmWin.originDy = originDy;
      confirmWin.sx0 = clamp(Math.max(trigW, 28) / confirmWin.w, 0.08, 1);
      confirmWin.sy0 = clamp(Math.max(trigH, 28) / confirmWin.h, 0.08, 1);

      confirmWin.x = originDx;
      confirmWin.y = originDy;
      confirmWin.vx = 0;
      confirmWin.vy = 0;
      confirmWin.z = 3.5;
      confirmWin.vz = 240;
      confirmWin.morph = 0;
      confirmWin.vmorph = 1.9;
      confirmWin.u = -0.04;
      confirmWin.vu = 1.35;

      var bankY = clamp(-(originDx / 155) * 10.5, -12, 12);
      var bankX = clamp((originDy / 145) * 9.5, -12, 12);
      if (Math.abs(bankY) < 2.5) bankY = originDx >= 0 ? -4.5 : 4.5;
      if (Math.abs(bankX) < 2.5) bankX = originDy >= 0 ? 4.0 : -4.0;

      confirmWin.rotY = bankY;
      confirmWin.vrotY = -bankY * 4.2;
      confirmWin.rotX = bankX;
      confirmWin.vrotX = -bankX * 4.2;
      confirmWin.rotZ = clamp((originDx * originDy) / 18000, -1.6, 1.6);
      confirmWin.vrotZ = -confirmWin.rotZ * 5;

      confirmWin.openElapsed = 0;
      confirmWin.rippleFired = false;
      confirmWin.closeElapsed = 0;
      confirmWin.atRest = false;

      renderFloatingWindow3D(confirmWin, 0.76, 0, 0);

      focusWithoutScroll(confirmCancelBtn);
      if (document.activeElement !== confirmCancelBtn) {
        window.requestAnimationFrame(function () {
          if (isConfirmOpenOrOpening()) {
            focusWithoutScroll(confirmCancelBtn);
          }
        });
      }

      ensurePhysicsLoop();
    }

    function closeConfirmDialog(didConfirm) {
      if (!isConfirmOpenOrOpening()) return;

      var fn = pendingConfirmFn;
      var trigEl = confirmTriggerEl;
      var focusMode = confirmAfterFocusMode;
      pendingConfirmFn = null;
      confirmTriggerEl = null;

      var trigStillInDom = Boolean(
        trigEl && document.body && document.body.contains(trigEl)
      );

      if (!didConfirm && trigStillInDom && typeof trigEl.getBoundingClientRect === 'function') {
        var tr = trigEl.getBoundingClientRect();
        if (tr && (tr.width > 0 || tr.height > 0)) {
          confirmWin.originDx = tr.left + tr.width / 2 - confirmWin.cx;
          confirmWin.originDy = tr.top + tr.height / 2 - confirmWin.cy;
        }
      }

      confirmBackdrop.dataset.state = 'closing';
      confirmDialog.dataset.state = 'closing';

      if (didConfirm && typeof fn === 'function') {
        fn();
      }

      confirmWin.closeMode =
        !didConfirm && trigStillInDom ? 'suckback' : 'dissolve';
      confirmWin.closeElapsed = 0;
      confirmWin.closeStartX = confirmWin.x;
      confirmWin.closeStartY = confirmWin.y;
      confirmWin.closeStartZ = confirmWin.z;
      confirmWin.closeStartMorph = clamp(confirmWin.morph, 0.08, 1);
      confirmWin.closeStartRotX = confirmWin.rotX;
      confirmWin.closeStartRotY = confirmWin.rotY;
      confirmWin.atRest = false;

      if (!didConfirm && trigStillInDom) {
        focusWithoutScroll(trigEl);
      } else if (didConfirm) {
        if (focusMode === 'group' && classTabsEl) {
          var activePill = classTabsEl.querySelector('.class-pill.is-active');
          focusWithoutScroll(activePill || studentNameInput || settingsClose);
        } else if (isStudentSearchOpen() && studentSearchInput) {
          focusWithoutScroll(studentSearchInput);
        } else {
          focusWithoutScroll(studentNameInput || settingsClose);
        }
      } else {
        focusWithoutScroll(studentNameInput || settingsClose);
      }

      ensurePhysicsLoop();
    }

    if (confirmCancelBtn) {
      confirmCancelBtn.addEventListener('click', function () {
        closeConfirmDialog(false);
      });
    }

    if (confirmAcceptBtn) {
      confirmAcceptBtn.addEventListener('click', function () {
        closeConfirmDialog(true);
      });
    }

    if (confirmDialog) {
      confirmDialog.addEventListener('click', function (e) {
        if (getConfirmState() !== 'open') return;
        if (
          (confirmCancelBtn && confirmCancelBtn.contains(e.target)) ||
          (confirmAcceptBtn && confirmAcceptBtn.contains(e.target))
        ) {
          return;
        }
        var nx = clamp(
          (e.clientX - confirmWin.cx) / (confirmWin.w / 2),
          -1,
          1
        );
        var ny = clamp(
          (e.clientY - confirmWin.cy) / (confirmWin.h / 2),
          -1,
          1
        );
        confirmWin.atRest = false;
        confirmWin.vu = clamp(confirmWin.vu + 0.65, -1.4, 1.4);
        confirmWin.vz -= 20;
        confirmWin.vrotY += nx * 34;
        confirmWin.vrotX -= ny * 30;
        fireFloatingWindowRipple(confirmWin, 0.6);
        ensurePhysicsLoop();
      });
    }

    if (confirmBackdrop) {
      confirmBackdrop.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerStartedInConfirm = Boolean(
          confirmDialog && confirmDialog.contains(e.target)
        );
      });

      confirmBackdrop.addEventListener('click', function (e) {
        var startedInside = pointerStartedInConfirm;
        pointerStartedInConfirm = false;
        if (e.target === confirmBackdrop && !startedInside) {
          closeConfirmDialog(false);
        }
      });
    }

    function clearConfirmPointerOrigin() {
      if (!pointerStartedInConfirm) return;
      window.setTimeout(function () {
        pointerStartedInConfirm = false;
      }, 0);
    }

    window.addEventListener('pointerup', clearConfirmPointerOrigin);
    window.addEventListener('pointercancel', clearConfirmPointerOrigin);

    /* ----- Class Group Bar Event Listeners ----- */
    function commitGroupDelete(delGroupId) {
      if (classState.groups.length <= 1) return;
      cancelOrFinishStudentDrag(true);

      var idx = -1;
      for (var i = 0; i < classState.groups.length; i++) {
        if (classState.groups[i].id === delGroupId) {
          idx = i;
          break;
        }
      }
      if (idx === -1) return;

      classState.groups.splice(idx, 1);
      var nextIdx = Math.min(idx, classState.groups.length - 1);
      classState.activeGroupId = classState.groups[nextIdx].id;

      saveClassGroupsState();
      renderClassTabs(true);
      renderActiveGroupStudents(true);
      if (isModalOpenOrOpening()) {
        cacheModalUntransformedMetrics();
      }
    }

    function promptGroupDelete(delGroupId, triggerEl) {
      if (classState.groups.length <= 1) return;
      var targetGroup = null;
      for (var i = 0; i < classState.groups.length; i++) {
        if (classState.groups[i].id === delGroupId) {
          targetGroup = classState.groups[i];
          break;
        }
      }
      if (!targetGroup) return;

      openConfirmDialog({
        title: 'Xóa nhóm lớp?',
        message:
          'Bạn có chắc muốn xóa nhóm lớp "' +
          targetGroup.name +
          '" (' +
          targetGroup.students.length +
          ' học sinh)? Danh sách học sinh trong nhóm này sẽ bị xóa.',
        confirmLabel: 'Xóa lớp',
        triggerEl: triggerEl,
        afterFocusMode: 'group',
        onConfirm: function () {
          commitGroupDelete(targetGroup.id);
        }
      });
    }

    if (classTabsEl) {
      classTabsEl.addEventListener('click', function (e) {
        var target = e.target;
        if (!target || typeof target.closest !== 'function') return;

        var delPillBtn = target.closest('.class-pill-delete');
        if (delPillBtn && classTabsEl.contains(delPillBtn)) {
          e.preventDefault();
          e.stopPropagation();
          promptGroupDelete(
            delPillBtn.getAttribute('data-delete-group-id'),
            delPillBtn
          );
          return;
        }

        var pillBtn = target.closest('.class-pill');
        if (!pillBtn || !classTabsEl.contains(pillBtn)) return;

        var groupId = pillBtn.getAttribute('data-group-id');
        if (!groupId || groupId === classState.activeGroupId) return;

        cancelOrFinishStudentDrag(true);
        classState.activeGroupId = groupId;
        saveClassGroupsState();
        renderClassTabs(true);
        renderActiveGroupStudents(true);
        if (isModalOpenOrOpening()) {
          cacheModalUntransformedMetrics();
        }
      });

      classTabsEl.addEventListener('keydown', function (e) {
        var target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        var delPillBtn = target.closest('.class-pill-delete');
        if (
          delPillBtn &&
          (e.key === 'Enter' || e.key === ' ' || e.code === 'Space')
        ) {
          e.preventDefault();
          e.stopPropagation();
          promptGroupDelete(
            delPillBtn.getAttribute('data-delete-group-id'),
            delPillBtn
          );
        }
      });
    }

    if (classAddTrigger) {
      classAddTrigger.addEventListener('click', function () {
        if (actionMode === 'class') {
          setActionMode('student', { skipFocus: true });
          focusWithoutScroll(classAddTrigger);
        } else {
          setActionMode('class');
        }
      });
    }

    if (classCancelBtn) {
      classCancelBtn.addEventListener('click', function () {
        setActionMode('student', { skipFocus: true });
        focusWithoutScroll(classAddTrigger);
      });
    }

    if (classAddForm && classNameInput) {
      classAddForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var cleanClassName = (classNameInput.value || '')
          .replace(/\s+/g, ' ')
          .trim();
        if (!cleanClassName) {
          focusWithoutScroll(classNameInput);
          return;
        }

        cancelOrFinishStudentDrag(true);

        var existingGroup = null;
        var lowerTarget = cleanClassName.toLowerCase();
        for (var i = 0; i < classState.groups.length; i++) {
          if (classState.groups[i].name.toLowerCase() === lowerTarget) {
            existingGroup = classState.groups[i];
            break;
          }
        }

        if (existingGroup) {
          classState.activeGroupId = existingGroup.id;
        } else {
          var newGroup = {
            id: 'cls_' + Date.now() + '_' + (++nextGroupUid),
            name: cleanClassName,
            students: []
          };
          classState.groups.push(newGroup);
          classState.activeGroupId = newGroup.id;
        }

        saveClassGroupsState();
        setActionMode('student', { skipFocus: true, skipMetrics: true });
        renderClassTabs(true);
        renderActiveGroupStudents(true);
        focusWithoutScroll(studentNameInput);

        if (isModalOpenOrOpening()) {
          cacheModalUntransformedMetrics();
        }
      });
    }

    /* ----- Expandable Student Search Event Listeners ----- */
    if (studentSearchTrigger) {
      studentSearchTrigger.addEventListener('click', function () {
        if (actionMode === 'search') {
          setActionMode('student', { skipFocus: true });
          focusWithoutScroll(studentSearchTrigger);
        } else {
          setActionMode('search');
        }
      });
    }

    if (studentSearchInput) {
      studentSearchInput.addEventListener('input', function () {
        cancelOrFinishStudentDrag(true);
        searchQuery = studentSearchInput.value || '';
        syncSearchClearButton();
        renderActiveGroupStudents(true);
      });
    }

    if (studentSearchClear) {
      studentSearchClear.addEventListener('click', function () {
        cancelOrFinishStudentDrag(true);
        var hasText = Boolean(
          studentSearchInput && studentSearchInput.value.length > 0
        );
        if (hasText) {
          searchQuery = '';
          studentSearchInput.value = '';
          syncSearchClearButton();
          renderActiveGroupStudents(true);
          focusWithoutScroll(studentSearchInput);
        } else {
          setActionMode('student', { skipFocus: true });
          focusWithoutScroll(studentSearchTrigger);
        }
      });
    }

    /* ----- Add, Delete, & Pointer Reorder Student Listeners ----- */
    if (studentAddForm && studentNameInput && studentListEl) {
      studentAddForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var cleanName = (studentNameInput.value || '')
          .replace(/\s+/g, ' ')
          .trim();
        if (!cleanName) {
          focusWithoutScroll(studentNameInput);
          return;
        }

        cancelOrFinishStudentDrag(true);

        var group = getActiveGroup();
        var wasEmpty = group.students.length === 0;
        var entry = { id: nextStudentUid++, name: cleanName };
        group.students.push(entry);
        saveClassGroupsState();

        if (isSearchFiltered()) {
          renderActiveGroupStudents(false);
        } else {
          if (wasEmpty) {
            studentListEl.textContent = '';
          }
          var emptyPlaceholder = studentListEl.querySelector('.student-empty');
          if (
            emptyPlaceholder &&
            emptyPlaceholder.parentNode === studentListEl
          ) {
            studentListEl.removeChild(emptyPlaceholder);
          }

          var newLi = buildStudentRowElement(entry, group.students.length - 1);
          studentListEl.appendChild(newLi);
          updateStudentCountLabel();
        }

        studentNameInput.value = '';
        focusWithoutScroll(studentNameInput);
        studentListEl.scrollTop = studentListEl.scrollHeight;

        if (isModalOpenOrOpening()) {
          cacheModalUntransformedMetrics();
        }
      });
    }

    if (studentListEl) {
      studentListEl.addEventListener('pointerdown', function (e) {
        if (dragState.mode !== 'idle' || isSearchFiltered()) return;
        var target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        if (target.closest('.student-delete-btn')) return;

        var li = target.closest('.student-item');
        if (!li || !studentListEl.contains(li)) return;
        if (li.classList.contains('is-removing')) return;
        if (studentListEl.querySelector('.is-removing')) return;

        var group = getActiveGroup();
        if (!group || group.students.length < 2) return;

        var isMouse = !e.pointerType || e.pointerType === 'mouse';
        if (isMouse) {
          if (e.button !== 0) return;
        } else {
          if (!target.closest('.student-drag-handle')) return;
          if (typeof e.preventDefault === 'function') e.preventDefault();
        }

        dragState.mode = 'armed';
        dragState.pointerId = e.pointerId !== undefined ? e.pointerId : 1;
        dragState.pointerType = isMouse ? 'mouse' : e.pointerType;
        dragState.draggedLi = li;
        dragState.startY = e.clientY;
        dragState.clientY = e.clientY;

        if (!isMouse) {
          engageStudentDrag();
        }
      });

      window.addEventListener('pointermove', function (e) {
        if (dragState.mode === 'idle') return;
        if (
          e.pointerId !== undefined &&
          dragState.pointerId !== null &&
          e.pointerId !== dragState.pointerId
        ) {
          return;
        }

        dragState.clientY = e.clientY;

        if (dragState.mode === 'armed') {
          if (Math.abs(e.clientY - dragState.startY) < 4) return;
          engageStudentDrag();
          return;
        }

        if (dragState.mode === 'dragging') {
          updateDragPosition();
          updateDragAutoScroll();
        }
      });

      window.addEventListener('pointerup', function (e) {
        if (dragState.mode === 'idle') return;
        if (
          e.pointerId !== undefined &&
          dragState.pointerId !== null &&
          e.pointerId !== dragState.pointerId
        ) {
          return;
        }
        cancelOrFinishStudentDrag(false);
      });

      window.addEventListener('pointercancel', function (e) {
        if (dragState.mode === 'idle') return;
        if (
          e.pointerId !== undefined &&
          dragState.pointerId !== null &&
          e.pointerId !== dragState.pointerId
        ) {
          return;
        }
        cancelOrFinishStudentDrag(true);
      });

      function commitStudentDelete(group, uid, li, delBtn) {
        if (!group || !li || li.classList.contains('is-removing')) return;

        var removeIdx = -1;
        for (var i = 0; i < group.students.length; i++) {
          if (group.students[i].id === uid) {
            removeIdx = i;
            break;
          }
        }
        if (removeIdx === -1) return;

        group.students.splice(removeIdx, 1);
        saveClassGroupsState();

        if (delBtn) delBtn.disabled = true;
        li.classList.add('is-removing');
        updateStudentCountLabel();
        renumberActiveStudentRows();

        window.setTimeout(function () {
          if (li.parentNode === studentListEl) {
            studentListEl.removeChild(li);
          }
          if (classState.activeGroupId === group.id) {
            if (isSearchFiltered()) {
              if (!studentListEl.querySelector('.is-removing')) {
                renderActiveGroupStudents(false);
              } else {
                renumberActiveStudentRows();
              }
            } else if (group.students.length === 0) {
              if (!studentListEl.querySelector('.student-item')) {
                studentListEl.textContent = '';
                studentListEl.appendChild(createEmptyStudentItem());
              }
            } else {
              renumberActiveStudentRows();
            }
          }
          if (isModalOpenOrOpening()) {
            cacheModalUntransformedMetrics();
          }
        }, DELETE_ANIM_MS);
      }

      studentListEl.addEventListener('click', function (e) {
        var target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        var delBtn = target.closest('.student-delete-btn');
        if (!delBtn || !studentListEl.contains(delBtn)) return;

        var li = delBtn.closest('.student-item');
        if (!li || li.classList.contains('is-removing')) return;

        cancelOrFinishStudentDrag(true);

        var group = getActiveGroup();
        var uid = Number(li.getAttribute('data-student-id'));
        var idx = -1;
        for (var i = 0; i < group.students.length; i++) {
          if (group.students[i].id === uid) {
            idx = i;
            break;
          }
        }
        if (idx === -1) return;

        var studentName = group.students[idx].name;
        openConfirmDialog({
          title: 'Xóa học sinh?',
          message:
            'Bạn có chắc muốn xóa "' +
            studentName +
            '" (STT ' +
            (idx + 1) +
            ') khỏi lớp ' +
            group.name +
            '? Các số thứ tự phía sau sẽ tự động lùi lại.',
          confirmLabel: 'Xóa',
          triggerEl: delBtn,
          afterFocusMode: 'student',
          onConfirm: function () {
            commitStudentDelete(group, uid, li, delBtn);
          }
        });
      });
    }

    /* =====================================================================
       Single Subtle Surface-Tension Ripples (Pure transform + opacity WAAPI)
       ===================================================================== */
    var activeTriggerRippleAnim = null;
    var activeModalRippleAnim = null;

    function fireTriggerRipple(offsetX, offsetY, strength) {
      if (!triggerRipple || typeof triggerRipple.animate !== 'function') return;
      if (activeTriggerRippleAnim) {
        try {
          activeTriggerRippleAnim.cancel();
        } catch (_err) {
          // Ignore
        }
        activeTriggerRippleAnim = null;
      }

      var ox = fmt(offsetX || 0, 2);
      var oy = fmt(offsetY || 0, 2);
      var alpha = clamp(0.48 * (strength || 1), 0.15, 0.72);

      try {
        var anim = triggerRipple.animate(
          [
            {
              transform:
                'translate3d(' +
                ox +
                'px, ' +
                oy +
                'px, 0px) scale3d(0.95, 0.95, 1)',
              opacity: alpha
            },
            {
              transform:
                'translate3d(' +
                ox +
                'px, ' +
                oy +
                'px, 0px) scale3d(1.56, 1.56, 1)',
              opacity: 0
            }
          ],
          {
            duration: 520,
            easing: 'cubic-bezier(0.18, 1, 0.32, 1)',
            composite: 'replace'
          }
        );
        activeTriggerRippleAnim = anim;
        anim.onfinish = function () {
          if (activeTriggerRippleAnim === anim) activeTriggerRippleAnim = null;
        };
      } catch (_err) {
        // Ignore WAAPI errors
      }
    }

    function fireModalRipple(strength) {
      if (!modalRipple || typeof modalRipple.animate !== 'function') return;
      if (activeModalRippleAnim) {
        try {
          activeModalRippleAnim.cancel();
        } catch (_err) {
          // Ignore
        }
        activeModalRippleAnim = null;
      }

      var alpha = clamp(0.42 * (strength || 1), 0.14, 0.64);

      try {
        var anim = modalRipple.animate(
          [
            {
              transform: 'scale3d(0.97, 0.96, 1)',
              opacity: alpha
            },
            {
              transform: 'scale3d(1.09, 1.16, 1)',
              opacity: 0
            }
          ],
          {
            duration: 540,
            easing: 'cubic-bezier(0.18, 1, 0.32, 1)',
            composite: 'replace'
          }
        );
        activeModalRippleAnim = anim;
        anim.onfinish = function () {
          if (activeModalRippleAnim === anim) activeModalRippleAnim = null;
        };
      } catch (_err) {
        // Ignore WAAPI errors
      }
    }

    /* =====================================================================
       Refined 3D Water-Cushion & Compact Cursor Caustic States
       ===================================================================== */
    function createButtonDropletState(el) {
      return {
        el: el,
        atRest: false,
        pressed: false,
        pressTiltX: 0,
        pressTiltY: 0,
        x: 0,
        vx: 0,
        y: 0,
        vy: 0,
        z: 0,
        vz: 0,
        u: 0,
        vu: 0,
        rotX: 0,
        vrotX: 0,
        rotY: 0,
        vrotY: 0,
        rotZ: 0,
        vrotZ: 0,
        prox: 0
      };
    }

    var trig = createButtonDropletState(settingsTrigger);
    var closeDrop = createButtonDropletState(settingsClose);
    var switchDrop = createButtonDropletState(themeToggle);
    var confirmCancelDrop = createButtonDropletState(confirmCancelBtn);
    var confirmAcceptDrop = createButtonDropletState(confirmAcceptBtn);
    var auraAtRest = false;

    var modal = {
      atRest: true,
      x: 0,
      vx: 0,
      y: 0,
      vy: 0,
      z: 0,
      vz: 0,
      morph: 1,
      vmorph: 0,
      u: 0,
      vu: 0,
      rotX: 0,
      vrotX: 0,
      rotY: 0,
      vrotY: 0,
      rotZ: 0,
      vrotZ: 0,
      rippleFired: true,
      closeElapsed: 0,
      closeStartX: 0,
      closeStartY: 0,
      closeStartZ: 0,
      closeStartMorph: 1,
      closeStartRotX: 0,
      closeStartRotY: 0,
      catchFired: false,
      lastDropAlpha: '1'
    };

    var cursor = {
      initialized: false,
      visible: false,
      causticX: 0,
      causticVx: 0,
      causticY: 0,
      causticVy: 0,
      lastTf: ''
    };

    var initialDark = false;
    try {
      var savedInit = window.localStorage.getItem('theme');
      if (savedInit === 'dark' || savedInit === 'light') {
        initialDark = savedInit === 'dark';
      } else {
        initialDark = root.dataset.theme === 'dark';
      }
    } catch (_err) {
      initialDark = root.dataset.theme === 'dark';
    }

    var orbState = {
      atRest: false,
      thumbX: initialDark ? THUMB_TRAVEL_PX : 0,
      thumbVx: 0,
      targetThumbX: initialDark ? THUMB_TRAVEL_PX : 0,
      rot: initialDark ? 20 : 0,
      vrot: 0,
      targetRot: initialDark ? 20 : 0,
      u: 0,
      vu: 0,
      wallImpactArmed: false
    };

    var pointer = {
      active: false,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      lastMoveTime: 0
    };

    var physicsRafId = null;
    var lastPhysicsTime = 0;

    /* =====================================================================
       Pure GPU Compositor Rendering (ONLY transform & opacity!)
       ===================================================================== */
    function renderTriggerAura(x, y, sx, sy, prox) {
      if (!triggerAura) return;
      var morphed =
        settingsTrigger && settingsTrigger.dataset.morphed === 'true';
      if (morphed || prox < 0.005) {
        if (!auraAtRest) {
          triggerAura.style.opacity = '0';
          triggerAura.style.transform = '';
          auraAtRest = true;
        }
      } else {
        auraAtRest = false;
        triggerAura.style.opacity = fmt(prox * 0.6, 3);
        triggerAura.style.transform =
          'translate3d(' +
          fmt(x, 2) +
          'px, ' +
          fmt(y, 2) +
          'px, 0px) scale3d(' +
          fmt(sx, 4) +
          ', ' +
          fmt(sy, 4) +
          ', 1)';
      }
    }

    function resetButtonDropletDOM(s, isTrigger) {
      var el = s.el;
      if (!el) return;
      s.x = 0;
      s.vx = 0;
      s.y = 0;
      s.vy = 0;
      s.z = 0;
      s.vz = 0;
      s.u = 0;
      s.vu = 0;
      s.rotX = 0;
      s.vrotX = 0;
      s.rotY = 0;
      s.vrotY = 0;
      s.rotZ = 0;
      s.vrotZ = 0;
      s.prox = 0;

      el.style.transform = '';
      if (isTrigger) {
        renderTriggerAura(0, 0, 1, 1, 0);
      }
      s.atRest = true;
    }

    function renderButtonDropletDOM(s, isTrigger) {
      var el = s.el;
      if (!el) return;
      s.atRest = false;

      var sx = clamp(1 + s.u, 0.88, 1.13);
      var sy = clamp(1 / sx, 0.88, 1.135);

      el.style.transform =
        'translate3d(' +
        fmt(s.x, 2) +
        'px, ' +
        fmt(s.y, 2) +
        'px, ' +
        fmt(s.z, 2) +
        'px) rotateX(' +
        fmt(s.rotX, 2) +
        'deg) rotateY(' +
        fmt(s.rotY, 2) +
        'deg) rotateZ(' +
        fmt(s.rotZ, 2) +
        'deg) scale3d(' +
        fmt(sx, 4) +
        ', ' +
        fmt(sy, 4) +
        ', 1)';

      if (isTrigger) {
        renderTriggerAura(s.x, s.y, sx, sy, s.prox);
      }
    }

    function isButtonConverged(
      s,
      targetX,
      targetY,
      targetZ,
      targetU,
      targetRotX,
      targetRotY,
      targetRotZ
    ) {
      return (
        Math.abs(s.x - targetX) < 0.03 &&
        Math.abs(s.y - targetY) < 0.03 &&
        Math.abs(s.z - targetZ) < 0.04 &&
        Math.abs(s.u - targetU) < 0.002 &&
        Math.abs(s.rotX - targetRotX) < 0.06 &&
        Math.abs(s.rotY - targetRotY) < 0.06 &&
        Math.abs(s.rotZ - targetRotZ) < 0.06 &&
        Math.abs(s.vx) < 0.2 &&
        Math.abs(s.vy) < 0.2 &&
        Math.abs(s.vz) < 0.2 &&
        Math.abs(s.vu) < 0.025 &&
        Math.abs(s.vrotX) < 0.35 &&
        Math.abs(s.vrotY) < 0.35 &&
        Math.abs(s.vrotZ) < 0.35
      );
    }

    /* =====================================================================
       Step 1: Proximity 3D Water Cushion (#settings-trigger & #settings-close)
       ===================================================================== */
    function stepProximityDroplet(
      s,
      fieldActive,
      restCx,
      restCy,
      radius,
      maxPull,
      maxZ,
      maxTilt,
      isTrigger,
      subSteps,
      h
    ) {
      if (!s.el) return true;

      var targetX = 0;
      var targetY = 0;
      var targetZ = 0;
      var targetU = 0;
      var targetRotX = 0;
      var targetRotY = 0;
      var targetRotZ = 0;
      var falloff = 0;

      if (fieldActive && pointer.active) {
        var dx = pointer.x - restCx;
        var dy = pointer.y - restCy;
        var distSq = dx * dx + dy * dy;

        if (distSq < radius * radius) {
          var dist = Math.sqrt(distSq);
          falloff = Math.pow(1 - dist / radius, 1.5);
          var tiltFalloff = Math.pow(1 - dist / radius, 0.8);

          targetX = clamp(dx * 0.24 * falloff, -maxPull, maxPull);
          targetY = clamp(dy * 0.24 * falloff, -maxPull, maxPull);
          targetZ = maxZ * falloff;

          targetRotY = clamp(
            clamp(dx / 28, -1, 1) * tiltFalloff * maxTilt,
            -maxTilt,
            maxTilt
          );
          targetRotX = clamp(
            clamp(-dy / 28, -1, 1) * tiltFalloff * maxTilt,
            -maxTilt,
            maxTilt
          );
          targetRotZ = clamp((dx * dy) / 1400, -1.8, 1.8) * falloff;
        }
      }

      if (
        falloff === 0 &&
        !s.pressed &&
        s.atRest &&
        s.x === 0 &&
        s.y === 0 &&
        s.z === 0 &&
        s.u === 0 &&
        s.rotX === 0 &&
        s.rotY === 0 &&
        s.rotZ === 0 &&
        s.vx === 0 &&
        s.vy === 0 &&
        s.vz === 0 &&
        s.vu === 0 &&
        s.vrotX === 0 &&
        s.vrotY === 0 &&
        s.vrotZ === 0
      ) {
        return true;
      }

      if (s.pressed) {
        targetZ = -3;
        targetU = 0.08;
        targetRotX = clamp(targetRotX + s.pressTiltX, -15, 15);
        targetRotY = clamp(targetRotY + s.pressTiltY, -15, 15);
      }

      s.prox = falloff;

      for (var step = 0; step < subSteps; step++) {
        stepSpring(s, 'x', 'vx', targetX, 15.2, 0.54, h);
        stepSpring(s, 'y', 'vy', targetY, 15.2, 0.54, h);
        stepSpring(s, 'z', 'vz', targetZ, 15.5, 0.52, h);
        stepSpring(s, 'u', 'vu', targetU, W0_DROPLET, ZETA_DROPLET, h);
        stepSpring(s, 'rotX', 'vrotX', targetRotX, W0_TILT, ZETA_TILT, h);
        stepSpring(s, 'rotY', 'vrotY', targetRotY, W0_TILT, ZETA_TILT, h);
        stepSpring(s, 'rotZ', 'vrotZ', targetRotZ, 14.0, 0.52, h);
      }

      var converged = isButtonConverged(
        s,
        targetX,
        targetY,
        targetZ,
        targetU,
        targetRotX,
        targetRotY,
        targetRotZ
      );

      if (converged) {
        s.x = targetX;
        s.y = targetY;
        s.z = targetZ;
        s.u = targetU;
        s.rotX = targetRotX;
        s.rotY = targetRotY;
        s.rotZ = targetRotZ;
        s.vx = 0;
        s.vy = 0;
        s.vz = 0;
        s.vu = 0;
        s.vrotX = 0;
        s.vrotY = 0;
        s.vrotZ = 0;

        if (falloff === 0 && !s.pressed) {
          if (!s.atRest) {
            resetButtonDropletDOM(s, isTrigger);
          }
        } else {
          renderButtonDropletDOM(s, isTrigger);
        }
        return true;
      }

      renderButtonDropletDOM(s, isTrigger);
      return false;
    }

    /* =====================================================================
       Step 2: #theme-toggle & .daynight-orb (~1.16x Refined Liquid Teardrop)
       ===================================================================== */
    function stepSwitchAndOrb(modalIsOpen, subSteps, h) {
      var switchConverged = true;

      if (themeToggle) {
        var targetZ = 0;
        var targetU = 0;
        var targetRotX = 0;
        var targetRotY = 0;
        var hovered = false;

        if (modalIsOpen && pointer.active) {
          if (
            pointer.x >= metrics.switchLeft - 14 &&
            pointer.x <= metrics.switchRight + 14 &&
            pointer.y >= metrics.switchTop - 14 &&
            pointer.y <= metrics.switchBottom + 14
          ) {
            hovered = true;
            var nx = clamp(
              (pointer.x - metrics.switchCx) / metrics.switchHalfW,
              -1,
              1
            );
            var ny = clamp(
              (pointer.y - metrics.switchCy) / metrics.switchHalfH,
              -1,
              1
            );
            targetRotY = nx * 7.5;
            targetRotX = -ny * 6.5;
            targetZ = 2.5;
          }
        }

        if (
          !hovered &&
          !switchDrop.pressed &&
          switchDrop.atRest &&
          switchDrop.z === 0 &&
          switchDrop.u === 0 &&
          switchDrop.rotX === 0 &&
          switchDrop.rotY === 0 &&
          switchDrop.vz === 0 &&
          switchDrop.vu === 0 &&
          switchDrop.vrotX === 0 &&
          switchDrop.vrotY === 0
        ) {
          switchConverged = true;
        } else {
          if (switchDrop.pressed) {
            targetZ = -2.5;
            targetU = 0.07;
            targetRotX = clamp(targetRotX + switchDrop.pressTiltX, -11, 11);
            targetRotY = clamp(targetRotY + switchDrop.pressTiltY, -11, 11);
          }

          for (var sIdx = 0; sIdx < subSteps; sIdx++) {
            stepSpring(switchDrop, 'z', 'vz', targetZ, 16.0, 0.52, h);
            stepSpring(
              switchDrop,
              'u',
              'vu',
              targetU,
              W0_DROPLET,
              ZETA_DROPLET,
              h
            );
            stepSpring(
              switchDrop,
              'rotX',
              'vrotX',
              targetRotX,
              W0_TILT,
              ZETA_TILT,
              h
            );
            stepSpring(
              switchDrop,
              'rotY',
              'vrotY',
              targetRotY,
              W0_TILT,
              ZETA_TILT,
              h
            );
          }

          switchConverged =
            Math.abs(switchDrop.z - targetZ) < 0.03 &&
            Math.abs(switchDrop.u - targetU) < 0.002 &&
            Math.abs(switchDrop.rotX - targetRotX) < 0.06 &&
            Math.abs(switchDrop.rotY - targetRotY) < 0.06 &&
            Math.abs(switchDrop.vz) < 0.2 &&
            Math.abs(switchDrop.vu) < 0.025 &&
            Math.abs(switchDrop.vrotX) < 0.35 &&
            Math.abs(switchDrop.vrotY) < 0.35;

          if (switchConverged) {
            switchDrop.z = targetZ;
            switchDrop.u = targetU;
            switchDrop.rotX = targetRotX;
            switchDrop.rotY = targetRotY;
            switchDrop.vz = 0;
            switchDrop.vu = 0;
            switchDrop.vrotX = 0;
            switchDrop.vrotY = 0;

            if (!hovered && !switchDrop.pressed) {
              if (!switchDrop.atRest) {
                themeToggle.style.transform = '';
                switchDrop.atRest = true;
              }
            } else {
              switchDrop.atRest = false;
              var cSx = clamp(1 + switchDrop.u, 0.89, 1.12);
              var cSy = clamp(1 / cSx, 0.89, 1.12);
              themeToggle.style.transform =
                'translate3d(0px, 0px, ' +
                fmt(switchDrop.z, 2) +
                'px) rotateX(' +
                fmt(switchDrop.rotX, 2) +
                'deg) rotateY(' +
                fmt(switchDrop.rotY, 2) +
                'deg) scale3d(' +
                fmt(cSx, 4) +
                ', ' +
                fmt(cSy, 4) +
                ', 1)';
            }
          } else {
            switchDrop.atRest = false;
            var swSx = clamp(1 + switchDrop.u, 0.89, 1.12);
            var swSy = clamp(1 / swSx, 0.89, 1.12);
            themeToggle.style.transform =
              'translate3d(0px, 0px, ' +
              fmt(switchDrop.z, 2) +
              'px) rotateX(' +
              fmt(switchDrop.rotX, 2) +
              'deg) rotateY(' +
              fmt(switchDrop.rotY, 2) +
              'deg) scale3d(' +
              fmt(swSx, 4) +
              ', ' +
              fmt(swSy, 4) +
              ', 1)';
          }
        }
      }

      var orbConverged = true;
      if (
        orbState.atRest &&
        !orbState.wallImpactArmed &&
        orbState.thumbX === orbState.targetThumbX &&
        orbState.thumbVx === 0 &&
        orbState.rot === orbState.targetRot &&
        orbState.vrot === 0 &&
        orbState.u === 0 &&
        orbState.vu === 0
      ) {
        orbConverged = true;
      } else {
        for (var oIdx = 0; oIdx < subSteps; oIdx++) {
          stepSpring(
            orbState,
            'thumbX',
            'thumbVx',
            orbState.targetThumbX,
            W0_THUMB,
            ZETA_THUMB,
            h
          );

          if (orbState.wallImpactArmed) {
            if (
              orbState.targetThumbX > 24 &&
              orbState.thumbX >= THUMB_TRAVEL_PX - 1.1
            ) {
              orbState.wallImpactArmed = false;
              orbState.vu = Math.min(orbState.vu, 0) - 2.15;
            } else if (
              orbState.targetThumbX < 24 &&
              orbState.thumbX <= 1.1
            ) {
              orbState.wallImpactArmed = false;
              orbState.vu = Math.min(orbState.vu, 0) - 2.15;
            }
          }

          if (orbState.thumbX > THUMB_TRAVEL_PX + 1.0) {
            orbState.thumbX = THUMB_TRAVEL_PX + 1.0;
            orbState.thumbVx *= -0.2;
          } else if (orbState.thumbX < -1.0) {
            orbState.thumbX = -1.0;
            orbState.thumbVx *= -0.2;
          }

          stepSpring(
            orbState,
            'rot',
            'vrot',
            orbState.targetRot,
            15.5,
            0.7,
            h
          );
          stepSpring(orbState, 'u', 'vu', 0, W0_ORB, ZETA_ORB, h);
        }

        var velStretch = clamp(Math.abs(orbState.thumbVx) / 2350, 0, 0.165);
        var totalOrbU = velStretch + orbState.u;
        var orbSx = clamp(1 + totalOrbU, 0.89, 1.18);
        var orbSy = clamp(1 / orbSx, 0.85, 1.125);

        orbConverged =
          !orbState.wallImpactArmed &&
          Math.abs(orbState.thumbX - orbState.targetThumbX) < 0.03 &&
          Math.abs(orbState.thumbVx) < 0.2 &&
          Math.abs(orbState.rot - orbState.targetRot) < 0.06 &&
          Math.abs(orbState.vrot) < 0.25 &&
          Math.abs(orbState.u) < 0.002 &&
          Math.abs(orbState.vu) < 0.025;

        if (orbConverged) {
          orbState.thumbX = orbState.targetThumbX;
          orbState.thumbVx = 0;
          orbState.rot = orbState.targetRot;
          orbState.vrot = 0;
          orbState.u = 0;
          orbState.vu = 0;
          orbSx = 1;
          orbSy = 1;

          if (!orbState.atRest) {
            if (daynightThumb) {
              daynightThumb.style.transform =
                'translate3d(' + fmt(orbState.thumbX, 2) + 'px, 0px, 0px)';
            }
            if (daynightOrb) {
              daynightOrb.style.transform =
                'scale3d(1, 1, 1) rotateZ(' + fmt(orbState.rot, 2) + 'deg)';
            }
            orbState.atRest = true;
          }
        } else {
          orbState.atRest = false;
          if (daynightThumb) {
            daynightThumb.style.transform =
              'translate3d(' + fmt(orbState.thumbX, 2) + 'px, 0px, 0px)';
          }
          if (daynightOrb) {
            daynightOrb.style.transform =
              'scale3d(' +
              fmt(orbSx, 4) +
              ', ' +
              fmt(orbSy, 4) +
              ', 1) rotateZ(' +
              fmt(orbState.rot, 2) +
              'deg)';
          }
        }
      }

      return switchConverged && orbConverged;
    }

    /* =====================================================================
       Step 3: #settings-modal Silky iOS Launch, Steady Roster, & Suck-Back
       ===================================================================== */
    function setModalDropAlpha(alphaVal) {
      if (!settingsModal) return;
      var nextStr =
        alphaVal === null || alphaVal === undefined || alphaVal >= 0.999
          ? '1'
          : fmt(alphaVal, 3);
      if (modal.lastDropAlpha !== nextStr) {
        modal.lastDropAlpha = nextStr;
        settingsModal.style.setProperty('--drop-alpha', nextStr);
      }
    }

    function renderModal3D(dropAlpha) {
      if (!settingsModal) return;
      modal.atRest = false;

      var mClamped = clamp(modal.morph, 0, 1);
      var baseSx = metrics.sx0 + (1 - metrics.sx0) * mClamped;
      var baseSy = metrics.sy0 + (1 - metrics.sy0) * mClamped;

      var dropSx = clamp(1 + modal.u, 0.88, 1.13);
      var dropSy = clamp(1 / dropSx, 0.88, 1.135);

      var finalSx = baseSx * dropSx;
      var finalSy = baseSy * dropSy;

      settingsModal.style.transform =
        'translate3d(' +
        fmt(modal.x, 2) +
        'px, ' +
        fmt(modal.y, 2) +
        'px, ' +
        fmt(modal.z, 2) +
        'px) rotateX(' +
        fmt(modal.rotX, 2) +
        'deg) rotateY(' +
        fmt(modal.rotY, 2) +
        'deg) rotateZ(' +
        fmt(modal.rotZ, 2) +
        'deg) scale3d(' +
        fmt(finalSx, 4) +
        ', ' +
        fmt(finalSy, 4) +
        ', 1)';

      setModalDropAlpha(dropAlpha);
    }

    function resetModalClosedDOM() {
      if (!settingsModal) return;
      modal.x = 0;
      modal.vx = 0;
      modal.y = 0;
      modal.vy = 0;
      modal.z = 0;
      modal.vz = 0;
      modal.morph = 1;
      modal.vmorph = 0;
      modal.u = 0;
      modal.vu = 0;
      modal.rotX = 0;
      modal.vrotX = 0;
      modal.rotY = 0;
      modal.vrotY = 0;
      modal.rotZ = 0;
      modal.vrotZ = 0;

      settingsModal.style.transform = '';
      settingsModal.style.opacity = '';
      setModalDropAlpha(1);
      modal.atRest = true;
    }

    function isPointerInsideStudentSection() {
      if (!metrics.hasStudentSection || !pointer.active) return false;
      return (
        pointer.x >= metrics.studentLeft - 4 &&
        pointer.x <= metrics.studentRight + 4 &&
        pointer.y >= metrics.studentTop - 4 &&
        pointer.y <= metrics.studentBottom + 4
      );
    }

    function stepModalDroplet(dt, subSteps, h) {
      if (!settingsModal || !settingsBackdrop) return true;
      var st = getModalState();

      if (st === 'closed') {
        return true;
      }

      if (st === 'closing') {
        modal.closeElapsed += dt;
        var t = clamp(modal.closeElapsed / MODAL_CLOSE_DURATION_S, 0, 1);

        var destX = metrics.trigCx - metrics.modalCx;
        var destY = metrics.trigCy - metrics.modalCy;

        var easeX = Math.pow(t, 1.52);
        var easeY = Math.pow(t, 1.2);
        var easeMorph = 1 - Math.pow(t, 1.35);
        var arcBell = Math.sin(Math.PI * t);

        modal.x = modal.closeStartX + (destX - modal.closeStartX) * easeX;
        modal.y = modal.closeStartY + (destY - modal.closeStartY) * easeY;
        modal.z = modal.closeStartZ * (1 - t) + 14 * arcBell;
        modal.morph = modal.closeStartMorph * easeMorph;
        modal.u = 0.08 * arcBell;
        modal.rotX = modal.closeStartRotX * (1 - t) - 9 * arcBell;
        modal.rotY = modal.closeStartRotY * (1 - t) + 11 * arcBell;
        modal.rotZ = -1.6 * arcBell;

        var streamAlpha = t < 0.72 ? 1 : 1 - ((t - 0.72) / 0.28) * 0.75;
        renderModal3D(streamAlpha);

        if (!modal.catchFired && modal.closeElapsed >= MODAL_CATCH_TIME_S) {
          modal.catchFired = true;
          if (settingsTrigger) {
            settingsTrigger.dataset.morphed = 'false';
          }
          fireTriggerRipple(0, 0, 0.95);

          trig.atRest = false;
          trig.vu = Math.min(trig.vu, 0) - 2.95;
          trig.vx += clamp(destX * 0.06, -34, 34);
          trig.vy += clamp(destY * 0.06, -28, 28);
          trig.vz -= 36;
          trig.vrotX += 48;
          trig.vrotY -= 55;
        }

        if (t >= 1) {
          if (settingsTrigger) {
            settingsTrigger.dataset.morphed = 'false';
          }
          if (
            settingsBackdrop.contains(document.activeElement) &&
            settingsTrigger
          ) {
            focusWithoutScroll(settingsTrigger);
          }
          settingsBackdrop.dataset.state = 'closed';
          settingsModal.dataset.state = 'closed';
          settingsBackdrop.setAttribute('aria-hidden', 'true');
          resetModalClosedDOM();
        }

        return false;
      }

      var targetX = 0;
      var targetY = 0;
      var targetZ = 0;
      var targetRotX = 0;
      var targetRotY = 0;
      var targetRotZ = 0;
      var modalHoverProx = 0;

      // Keep modal 100% rock-steady when confirm is open, dragging, inside .student-section, or typing!
      var steadyRosterActive =
        isConfirmActive() ||
        dragState.mode !== 'idle' ||
        isPointerInsideStudentSection() ||
        (studentNameInput && document.activeElement === studentNameInput) ||
        (classNameInput && document.activeElement === classNameInput) ||
        (studentSearchInput && document.activeElement === studentSearchInput);

      if (pointer.active && st === 'open' && !steadyRosterActive) {
        var relX = pointer.x - metrics.modalCx;
        var relY = pointer.y - metrics.modalCy;
        var halfW = metrics.modalW / 2;
        var halfH = metrics.modalH / 2;

        var overX = Math.max(0, Math.abs(relX) - halfW);
        var overY = Math.max(0, Math.abs(relY) - halfH);
        var outsideDistSq = overX * overX + overY * overY;

        if (outsideDistSq < MODAL_HOVER_HALO_PX * MODAL_HOVER_HALO_PX) {
          var outsideDist = Math.sqrt(outsideDistSq);
          modalHoverProx = Math.pow(
            1 - outsideDist / MODAL_HOVER_HALO_PX,
            1.2
          );
          var nx = clamp(relX / halfW, -1, 1);
          var ny = clamp(relY / halfH, -1, 1);

          targetRotY = nx * 4.2 * modalHoverProx;
          targetRotX = -ny * 3.4 * modalHoverProx;
          targetRotZ = nx * ny * 0.5 * modalHoverProx;
          targetZ = 4 * modalHoverProx;
          targetX = nx * 1.6 * modalHoverProx;
          targetY = ny * 1.4 * modalHoverProx;
        }
      }

      if (
        st === 'open' &&
        modalHoverProx === 0 &&
        modal.atRest &&
        modal.rippleFired &&
        modal.x === 0 &&
        modal.y === 0 &&
        modal.z === 0 &&
        modal.morph === 1 &&
        modal.u === 0 &&
        modal.rotX === 0 &&
        modal.rotY === 0 &&
        modal.rotZ === 0 &&
        modal.vx === 0 &&
        modal.vy === 0 &&
        modal.vz === 0 &&
        modal.vmorph === 0 &&
        modal.vu === 0 &&
        modal.vrotX === 0 &&
        modal.vrotY === 0 &&
        modal.vrotZ === 0
      ) {
        return true;
      }

      for (var step = 0; step < subSteps; step++) {
        stepSpring(modal, 'x', 'vx', targetX, 15.8, 0.83, h);
        stepSpring(modal, 'y', 'vy', targetY, 13.8, 0.81, h);
        stepSpring(modal, 'z', 'vz', targetZ, 15.0, 0.58, h);
        stepSpring(modal, 'morph', 'vmorph', 1, 16.8, 0.84, h);
        stepSpring(modal, 'u', 'vu', 0, W0_DROPLET, ZETA_DROPLET, h);
        stepSpring(modal, 'rotX', 'vrotX', targetRotX, W0_TILT, 0.52, h);
        stepSpring(modal, 'rotY', 'vrotY', targetRotY, W0_TILT, 0.52, h);
        stepSpring(modal, 'rotZ', 'vrotZ', targetRotZ, 14.0, 0.56, h);
      }

      var centerDist = Math.hypot(modal.x - targetX, modal.y - targetY);

      if (!modal.rippleFired && centerDist < 42) {
        modal.rippleFired = true;
        modal.vu = Math.max(modal.vu, 0) + 2.85;
        modal.vrotX += 24;
        modal.vrotY -= 28;
        fireModalRipple(0.85);
      }

      if (st === 'opening' && centerDist < 28 && modal.morph > 0.94) {
        settingsModal.dataset.state = 'open';
        if (!settingsModal.contains(document.activeElement)) {
          focusWithoutScroll(settingsClose);
        }
      }

      var modalConverged =
        getModalState() === 'open' &&
        centerDist < 0.035 &&
        Math.abs(modal.z - targetZ) < 0.04 &&
        Math.abs(modal.morph - 1) < 0.002 &&
        Math.abs(modal.u) < 0.002 &&
        Math.abs(modal.rotX - targetRotX) < 0.06 &&
        Math.abs(modal.rotY - targetRotY) < 0.06 &&
        Math.abs(modal.rotZ - targetRotZ) < 0.06 &&
        Math.abs(modal.vx) < 0.2 &&
        Math.abs(modal.vy) < 0.2 &&
        Math.abs(modal.vz) < 0.2 &&
        Math.abs(modal.vu) < 0.025 &&
        Math.abs(modal.vrotX) < 0.35 &&
        Math.abs(modal.vrotY) < 0.35;

      if (modalConverged) {
        modal.x = targetX;
        modal.y = targetY;
        modal.z = targetZ;
        modal.morph = 1;
        modal.u = 0;
        modal.rotX = targetRotX;
        modal.rotY = targetRotY;
        modal.rotZ = targetRotZ;
        modal.vx = 0;
        modal.vy = 0;
        modal.vz = 0;
        modal.vmorph = 0;
        modal.vu = 0;
        modal.vrotX = 0;
        modal.vrotY = 0;
        modal.vrotZ = 0;

        if (modalHoverProx === 0) {
          if (!modal.atRest) {
            settingsModal.style.transform = '';
            setModalDropAlpha(1);
            modal.atRest = true;
          }
        } else {
          renderModal3D(1);
        }
        return true;
      }

      var openDropAlpha =
        getModalState() === 'opening'
          ? clamp(0.84 + modal.morph * 0.22, 0.84, 1)
          : 1;
      renderModal3D(openDropAlpha);
      return false;
    }

    /* =====================================================================
       Step 4: Compact Borderless Cursor Glow (#cursor-caustic ONLY)
       ===================================================================== */
    function renderCursorCausticInstant(x, y) {
      if (!cursorCaustic) return;
      var tf = 'translate3d(' + fmt(x, 1) + 'px, ' + fmt(y, 1) + 'px, 0px)';
      if (cursor.lastTf !== tf) {
        cursor.lastTf = tf;
        cursorCaustic.style.transform = tf;
      }
    }

    function stepCursorCaustic(subSteps, h) {
      if (
        !cursorStage ||
        !cursorCaustic ||
        !cursor.initialized ||
        !cursor.visible
      ) {
        return true;
      }

      for (var cIdx = 0; cIdx < subSteps; cIdx++) {
        stepSpring(
          cursor,
          'causticX',
          'causticVx',
          pointer.x,
          W0_CURSOR_CAUSTIC,
          ZETA_CURSOR_CAUSTIC,
          h
        );
        stepSpring(
          cursor,
          'causticY',
          'causticVy',
          pointer.y,
          W0_CURSOR_CAUSTIC,
          ZETA_CURSOR_CAUSTIC,
          h
        );
      }

      var cursorQuiet =
        Math.abs(cursor.causticX - pointer.x) < 0.25 &&
        Math.abs(cursor.causticY - pointer.y) < 0.25 &&
        Math.abs(cursor.causticVx) < 0.8 &&
        Math.abs(cursor.causticVy) < 0.8;

      if (cursorQuiet) {
        cursor.causticX = pointer.x;
        cursor.causticY = pointer.y;
        cursor.causticVx = 0;
        cursor.causticVy = 0;
      }

      var nextTf =
        'translate3d(' +
        fmt(cursor.causticX, 1) +
        'px, ' +
        fmt(cursor.causticY, 1) +
        'px, 0px)';
      if (cursor.lastTf !== nextTf) {
        cursor.lastTf = nextTf;
        cursorCaustic.style.transform = nextTf;
      }

      return cursorQuiet;
    }

    /* =====================================================================
       Step 5: Reusable 4-Plane 3D Floating Window Stepper (#confirm-dialog)
       ===================================================================== */
    function stepFloatingWindow3D(winState, dt, subSteps, h, onClosed) {
      var winEl = winState.windowEl;
      var backEl = winState.backdropEl;
      if (!winEl || !backEl) return true;

      var st = winEl.dataset.state || 'closed';
      if (st === 'closed') {
        return true;
      }

      if (st === 'closing') {
        winState.closeElapsed += dt;
        var t = clamp(winState.closeElapsed / winState.closeDurationS, 0, 1);
        var arcBell = Math.sin(Math.PI * t);

        if (winState.closeMode === 'suckback') {
          var destX = winState.originDx;
          var destY = winState.originDy;
          var easeX = Math.pow(t, 1.48);
          var easeY = Math.pow(t, 1.18);
          var easeMorph = 1 - Math.pow(t, 1.32);

          winState.x =
            winState.closeStartX + (destX - winState.closeStartX) * easeX;
          winState.y =
            winState.closeStartY + (destY - winState.closeStartY) * easeY;
          winState.z = winState.closeStartZ * (1 - t) + 12 * arcBell;
          winState.morph = winState.closeStartMorph * easeMorph;
          winState.u = 0.075 * arcBell;
          winState.rotX =
            winState.closeStartRotX * (1 - t) +
            clamp(-(destY / 150) * 9, -11, 11) * arcBell;
          winState.rotY =
            winState.closeStartRotY * (1 - t) +
            clamp((destX / 150) * 10, -12, 12) * arcBell;
          winState.rotZ = clamp((destX * destY) / 20000, -1.5, 1.5) * arcBell;

          var suckAlpha = t < 0.7 ? 1 : 1 - ((t - 0.7) / 0.3) * 0.75;
          renderFloatingWindow3D(winState, suckAlpha, 0, 0);
        } else {
          var dissX = winState.originDx * 0.35;
          var dissY = winState.originDy * 0.35;
          var easePos = Math.pow(t, 1.35);

          winState.x =
            winState.closeStartX + (dissX - winState.closeStartX) * easePos;
          winState.y =
            winState.closeStartY + (dissY - winState.closeStartY) * easePos;
          winState.z = winState.closeStartZ * (1 - t) + 10 * arcBell;
          winState.morph =
            winState.closeStartMorph +
            (0.18 - winState.closeStartMorph) * Math.pow(t, 1.25);
          winState.u = 0.065 * arcBell;
          winState.rotX = winState.closeStartRotX * (1 - t) - 6 * arcBell;
          winState.rotY =
            winState.closeStartRotY * (1 - t) +
            (dissX >= 0 ? 7 : -7) * arcBell;
          winState.rotZ = 0;

          var dissAlpha = clamp(1 - Math.pow(t, 1.3), 0, 1);
          renderFloatingWindow3D(winState, dissAlpha, 0, 0);
        }

        if (t >= 1) {
          backEl.dataset.state = 'closed';
          winEl.dataset.state = 'closed';
          backEl.setAttribute('aria-hidden', 'true');
          resetFloatingWindowClosedDOM(winState);
          if (typeof onClosed === 'function') {
            onClosed();
          }
          return true;
        }

        return false;
      }

      winState.openElapsed += dt;

      var targetX = 0;
      var targetY = 0;
      var targetZ = 0;
      var targetRotX = 0;
      var targetRotY = 0;
      var targetRotZ = 0;
      var innerX = 0;
      var innerY = 0;
      var hoverProx = 0;

      if (
        pointer.active &&
        (st === 'open' || (st === 'opening' && winState.openElapsed >= 0.22))
      ) {
        var relX = pointer.x - winState.cx;
        var relY = pointer.y - winState.cy;
        var halfW = winState.w / 2;
        var halfH = winState.h / 2;

        var overX = Math.max(0, Math.abs(relX) - halfW);
        var overY = Math.max(0, Math.abs(relY) - halfH);
        var outDistSq = overX * overX + overY * overY;

        if (outDistSq < winState.hoverHaloPx * winState.hoverHaloPx) {
          var outDist = Math.sqrt(outDistSq);
          hoverProx = Math.pow(1 - outDist / winState.hoverHaloPx, 1.2);
          var nx = clamp(relX / halfW, -1, 1);
          var ny = clamp(relY / halfH, -1, 1);

          targetRotY = nx * winState.maxRotY * hoverProx;
          targetRotX = -ny * winState.maxRotX * hoverProx;
          targetRotZ = nx * ny * 0.45 * hoverProx;
          targetZ = winState.hoverZ * hoverProx;
          targetX = nx * 1.5 * hoverProx;
          targetY = ny * 1.3 * hoverProx;
          innerX = nx * winState.innerParallaxPx * hoverProx;
          innerY = ny * winState.innerParallaxPx * hoverProx;
        }
      }

      if (
        st === 'open' &&
        hoverProx === 0 &&
        winState.atRest &&
        winState.rippleFired &&
        winState.x === 0 &&
        winState.y === 0 &&
        winState.z === 0 &&
        winState.morph === 1 &&
        winState.u === 0 &&
        winState.rotX === 0 &&
        winState.rotY === 0 &&
        winState.rotZ === 0 &&
        winState.vx === 0 &&
        winState.vy === 0 &&
        winState.vz === 0 &&
        winState.vmorph === 0 &&
        winState.vu === 0 &&
        winState.vrotX === 0 &&
        winState.vrotY === 0 &&
        winState.vrotZ === 0
      ) {
        return true;
      }

      for (var step = 0; step < subSteps; step++) {
        stepSpring(winState, 'x', 'vx', targetX, 16.5, 0.76, h);
        stepSpring(winState, 'y', 'vy', targetY, 14.8, 0.74, h);
        stepSpring(winState, 'z', 'vz', targetZ, 15.5, 0.58, h);
        stepSpring(winState, 'morph', 'vmorph', 1, 17.5, 0.72, h);
        stepSpring(winState, 'u', 'vu', 0, W0_DROPLET, ZETA_DROPLET, h);
        stepSpring(winState, 'rotX', 'vrotX', targetRotX, W0_TILT, 0.52, h);
        stepSpring(winState, 'rotY', 'vrotY', targetRotY, W0_TILT, 0.52, h);
        stepSpring(winState, 'rotZ', 'vrotZ', targetRotZ, 14.0, 0.56, h);
      }

      var centerDist = Math.hypot(
        winState.x - targetX,
        winState.y - targetY
      );

      if (!winState.rippleFired && centerDist < 38) {
        winState.rippleFired = true;
        winState.vu = Math.max(winState.vu, 0) + 2.85;
        winState.vrotX += winState.originDy >= 0 ? -20 : 20;
        winState.vrotY += winState.originDx >= 0 ? 22 : -22;
        fireFloatingWindowRipple(winState, 0.85);
      }

      if (
        st === 'opening' &&
        centerDist < 16 &&
        winState.morph > 0.95 &&
        winState.openElapsed >= 0.35
      ) {
        winEl.dataset.state = 'open';
      }

      var currentSt = winEl.dataset.state || 'closed';
      var converged =
        currentSt === 'open' &&
        centerDist < 0.035 &&
        Math.abs(winState.z - targetZ) < 0.04 &&
        Math.abs(winState.morph - 1) < 0.002 &&
        Math.abs(winState.u) < 0.002 &&
        Math.abs(winState.rotX - targetRotX) < 0.06 &&
        Math.abs(winState.rotY - targetRotY) < 0.06 &&
        Math.abs(winState.rotZ - targetRotZ) < 0.06 &&
        Math.abs(winState.vx) < 0.2 &&
        Math.abs(winState.vy) < 0.2 &&
        Math.abs(winState.vz) < 0.2 &&
        Math.abs(winState.vu) < 0.025 &&
        Math.abs(winState.vrotX) < 0.35 &&
        Math.abs(winState.vrotY) < 0.35;

      if (converged) {
        winState.x = targetX;
        winState.y = targetY;
        winState.z = targetZ;
        winState.morph = 1;
        winState.u = 0;
        winState.rotX = targetRotX;
        winState.rotY = targetRotY;
        winState.rotZ = targetRotZ;
        winState.vx = 0;
        winState.vy = 0;
        winState.vz = 0;
        winState.vmorph = 0;
        winState.vu = 0;
        winState.vrotX = 0;
        winState.vrotY = 0;
        winState.vrotZ = 0;

        if (hoverProx === 0) {
          if (!winState.atRest) {
            winEl.style.transform = '';
            setFloatingWindowVars(winState, 1, 0, 0);
            winState.atRest = true;
          }
        } else {
          renderFloatingWindow3D(winState, 1, innerX, innerY);
        }
        return true;
      }

      var openAlpha =
        currentSt === 'opening'
          ? clamp(0.76 + winState.morph * 0.34, 0.76, 1)
          : 1;
      renderFloatingWindow3D(winState, openAlpha, innerX, innerY);
      return false;
    }

    function handleConfirmClosed() {
      if (
        confirmBackdrop &&
        confirmBackdrop.contains(document.activeElement)
      ) {
        focusWithoutScroll(studentNameInput || settingsClose);
      }
    }

    /* =====================================================================
       Master Locked-120fps Compositor Physics Loop (0% Idle/Stationary CPU)
       ===================================================================== */
    function tickPhysics(now) {
      var rawDt = lastPhysicsTime > 0 ? (now - lastPhysicsTime) / 1000 : 1 / 60;
      lastPhysicsTime = now;
      var dt = clamp(rawDt > 0 ? rawDt : 1 / 60, 0.001, MAX_FRAME_DT);
      var subSteps = Math.max(1, Math.ceil(dt / MAX_SUBSTEP_H));
      var h = dt / subSteps;

      var modalState = getModalState();
      var trigFieldActive =
        modalState === 'closed' &&
        Boolean(settingsTrigger && settingsTrigger.dataset.morphed !== 'true');

      var trigQuiet = stepProximityDroplet(
        trig,
        trigFieldActive,
        metrics.trigCx,
        metrics.trigCy,
        TRIGGER_RADIUS_PX,
        TRIGGER_MAX_PULL_PX,
        TRIGGER_MAX_Z_PX,
        TRIGGER_MAX_TILT_DEG,
        true,
        subSteps,
        h
      );

      var modalQuiet = stepModalDroplet(dt, subSteps, h);

      var confirmQuiet = stepFloatingWindow3D(
        confirmWin,
        dt,
        subSteps,
        h,
        handleConfirmClosed
      );

      var confirmState = getConfirmState();
      var confirmBtnsActive = confirmState === 'open' || confirmState === 'opening';

      var confirmCancelQuiet = stepProximityDroplet(
        confirmCancelDrop,
        confirmBtnsActive,
        confirmWin.cancelCx,
        confirmWin.cancelCy,
        CONFIRM_BTN_RADIUS_PX,
        CONFIRM_BTN_MAX_PULL_PX,
        CONFIRM_BTN_MAX_Z_PX,
        CONFIRM_BTN_MAX_TILT_DEG,
        false,
        subSteps,
        h
      );

      var confirmAcceptQuiet = stepProximityDroplet(
        confirmAcceptDrop,
        confirmBtnsActive,
        confirmWin.acceptCx,
        confirmWin.acceptCy,
        CONFIRM_BTN_RADIUS_PX,
        CONFIRM_BTN_MAX_PULL_PX,
        CONFIRM_BTN_MAX_Z_PX,
        CONFIRM_BTN_MAX_TILT_DEG,
        false,
        subSteps,
        h
      );

      modalState = getModalState();
      var closeFieldActive = modalState === 'open' && !isConfirmActive();

      var closeQuiet = stepProximityDroplet(
        closeDrop,
        closeFieldActive,
        metrics.closeCx,
        metrics.closeCy,
        CLOSE_RADIUS_PX,
        CLOSE_MAX_PULL_PX,
        CLOSE_MAX_Z_PX,
        CLOSE_MAX_TILT_DEG,
        false,
        subSteps,
        h
      );

      var switchQuiet = stepSwitchAndOrb(
        (modalState === 'open' || modalState === 'opening') &&
          !isConfirmActive(),
        subSteps,
        h
      );

      var cursorQuiet = stepCursorCaustic(subSteps, h);

      if (
        trigQuiet &&
        modalQuiet &&
        confirmQuiet &&
        confirmCancelQuiet &&
        confirmAcceptQuiet &&
        closeQuiet &&
        switchQuiet &&
        cursorQuiet
      ) {
        physicsRafId = null;
        lastPhysicsTime = 0;
      } else {
        physicsRafId = window.requestAnimationFrame(tickPhysics);
      }
    }

    function ensurePhysicsLoop() {
      if (physicsRafId !== null) return;
      lastPhysicsTime = performance.now();
      physicsRafId = window.requestAnimationFrame(tickPhysics);
    }

    /* =====================================================================
       Pointer Field, Cursor Glow Lifecycle, & Tactile Droplet Bindings
       ===================================================================== */
    window.addEventListener(
      'pointermove',
      function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') {
          if (cursor.visible) {
            cursor.visible = false;
            if (cursorStage) cursorStage.dataset.active = 'false';
          }
          return;
        }

        var now = performance.now();
        var moveDt =
          pointer.lastMoveTime > 0
            ? clamp((now - pointer.lastMoveTime) / 1000, 0.004, 0.1)
            : 0.016;
        var dxMove = pointer.active ? e.clientX - pointer.x : 0;
        var dyMove = pointer.active ? e.clientY - pointer.y : 0;

        pointer.vx = clamp(dxMove / moveDt, -2000, 2000);
        pointer.vy = clamp(dyMove / moveDt, -2000, 2000);
        pointer.active = true;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.lastMoveTime = now;

        if (!cursor.initialized || !cursor.visible) {
          cursor.initialized = true;
          cursor.visible = true;
          cursor.causticX = e.clientX;
          cursor.causticY = e.clientY;
          cursor.causticVx = 0;
          cursor.causticVy = 0;
          renderCursorCausticInstant(e.clientX, e.clientY);
        }

        if (cursorStage && cursorStage.dataset.active !== 'true') {
          cursorStage.dataset.active = 'true';
        }

        if (
          getModalState() === 'closed' &&
          settingsTrigger &&
          settingsTrigger.dataset.morphed !== 'true'
        ) {
          var dxTrig = e.clientX - metrics.trigCx;
          var dyTrig = e.clientY - metrics.trigCy;
          var distSq = dxTrig * dxTrig + dyTrig * dyTrig;
          if (distSq < TRIGGER_RADIUS_PX * TRIGGER_RADIUS_PX) {
            var dist = Math.sqrt(distSq);
            var fall = Math.pow(1 - dist / TRIGGER_RADIUS_PX, 1.3);
            var speed = Math.hypot(pointer.vx, pointer.vy);
            if (speed > 160) {
              var shearImpulse =
                ((Math.abs(dxMove) - Math.abs(dyMove)) * 0.012 +
                  Math.hypot(dxMove, dyMove) * 0.008) *
                fall;
              trig.vu = clamp(trig.vu + shearImpulse, -1.1, 1.1);
              trig.atRest = false;
            }
          }
        }

        ensurePhysicsLoop();
      },
      { passive: true }
    );

    function deactivatePointer() {
      if (!pointer.active && !cursor.visible) return;
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
      cursor.visible = false;
      if (cursorStage) {
        cursorStage.dataset.active = 'false';
      }
      ensurePhysicsLoop();
    }

    document.addEventListener('pointerleave', deactivatePointer);
    window.addEventListener('blur', deactivatePointer);
    window.addEventListener('mouseout', function (e) {
      if (!e.relatedTarget && !e.toElement) {
        deactivatePointer();
      }
    });

    function bindDropletPress(drop, isTrigger, isSwitch) {
      var el = drop.el;
      if (!el) return;

      el.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;

        drop.pressed = true;
        drop.atRest = false;
        var cx = isTrigger
          ? metrics.trigCx + drop.x
          : isSwitch
            ? metrics.switchCx
            : el === confirmCancelBtn
              ? confirmWin.cancelCx + drop.x
              : el === confirmAcceptBtn
                ? confirmWin.acceptCx + drop.x
                : metrics.closeCx + drop.x;
        var cy = isTrigger
          ? metrics.trigCy + drop.y
          : isSwitch
            ? metrics.switchCy
            : el === confirmCancelBtn
              ? confirmWin.cancelCy + drop.y
              : el === confirmAcceptBtn
                ? confirmWin.acceptCy + drop.y
                : metrics.closeCy + drop.y;
        var hw = isTrigger
          ? metrics.trigW / 2
          : isSwitch
            ? metrics.switchHalfW
            : el === confirmCancelBtn
              ? confirmWin.cancelHw
              : el === confirmAcceptBtn
                ? confirmWin.acceptHw
                : 16;
        var hh = isTrigger
          ? metrics.trigH / 2
          : isSwitch
            ? metrics.switchHalfH
            : el === confirmCancelBtn
              ? confirmWin.cancelHh
              : el === confirmAcceptBtn
                ? confirmWin.acceptHh
                : 16;

        var nx = clamp((e.clientX - cx) / hw, -1, 1);
        var ny = clamp((e.clientY - cy) / hh, -1, 1);
        drop.pressTiltY = nx * (isSwitch ? 5 : 6);
        drop.pressTiltX = -ny * (isSwitch ? 5 : 6);

        drop.vu = clamp(drop.vu + (isSwitch ? 0.45 : 0.65), -1.6, 1.4);
        drop.vz -= isSwitch ? 20 : 28;
        ensurePhysicsLoop();
      });

      function releasePress(fireBounce) {
        if (!drop.pressed) return;
        drop.pressed = false;
        drop.atRest = false;
        drop.pressTiltX = 0;
        drop.pressTiltY = 0;

        if (fireBounce) {
          drop.vz = Math.max(drop.vz, 0) + (isTrigger ? 58 : isSwitch ? 34 : 46);
          drop.vu =
            Math.min(drop.vu, 0) - (isTrigger ? 2.95 : isSwitch ? 1.45 : 2.15);
          drop.vrotX += drop.rotX >= 0 ? -42 : 42;
          drop.vrotY += drop.rotY >= 0 ? -46 : 46;
          if (isTrigger) {
            fireTriggerRipple(drop.x, drop.y, 0.9);
          }
          ensurePhysicsLoop();
        }
      }

      el.addEventListener('pointerup', function () {
        releasePress(true);
      });
      el.addEventListener('pointercancel', function () {
        releasePress(true);
      });
      el.addEventListener('pointerleave', function () {
        releasePress(true);
      });

      el.addEventListener('keydown', function (e) {
        if (e.repeat) return;
        if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;

        if (e.key === 'Enter') {
          drop.atRest = false;
          drop.vz = Math.max(drop.vz, 0) + (isTrigger ? 56 : 36);
          drop.vu = Math.min(drop.vu, 0) - (isTrigger ? 2.9 : 1.5);
          drop.vrotX -= 36;
          drop.vrotY += 40;
          if (isTrigger) fireTriggerRipple(drop.x, drop.y, 0.9);
          ensurePhysicsLoop();
        } else if (e.key === ' ' || e.code === 'Space') {
          drop.pressed = true;
          drop.atRest = false;
          drop.vu = clamp(drop.vu + 0.55, -1.6, 1.4);
          drop.vz -= 24;
          ensurePhysicsLoop();
        }
      });

      el.addEventListener('keyup', function (e) {
        if ((e.key === ' ' || e.code === 'Space') && drop.pressed) {
          releasePress(true);
        }
      });

      el.addEventListener('blur', function () {
        if (drop.pressed) {
          releasePress(true);
        }
      });
    }

    bindDropletPress(trig, true, false);
    bindDropletPress(closeDrop, false, false);
    bindDropletPress(switchDrop, false, true);
    bindDropletPress(confirmCancelDrop, false, false);
    bindDropletPress(confirmAcceptDrop, false, false);

    if (studentNameInput) {
      studentNameInput.addEventListener('focus', function () {
        if (Math.abs(modal.rotX) > 0.01 || Math.abs(modal.rotY) > 0.01) {
          ensurePhysicsLoop();
        }
      });
    }

    if (classNameInput) {
      classNameInput.addEventListener('focus', function () {
        if (Math.abs(modal.rotX) > 0.01 || Math.abs(modal.rotY) > 0.01) {
          ensurePhysicsLoop();
        }
      });
    }

    if (studentSearchInput) {
      studentSearchInput.addEventListener('focus', function () {
        if (Math.abs(modal.rotX) > 0.01 || Math.abs(modal.rotY) > 0.01) {
          ensurePhysicsLoop();
        }
      });
    }

    /* =====================================================================
       Modal Open / Close / Subtle Tap Cushion / Focus Trap
       ===================================================================== */
    var pointerStartedInModal = false;

    function getModalFocusableElements() {
      if (!settingsModal) return [];
      var candidates = settingsModal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      var list = [];
      for (var k = 0; k < candidates.length; k++) {
        var node = candidates[k];
        if (node.getAttribute('aria-hidden') === 'true') continue;
        if (node.hidden || node.getAttribute('hidden') !== null) continue;
        if (typeof node.closest === 'function' && node.closest('[hidden]')) {
          continue;
        }
        list.push(node);
      }
      return list;
    }

    function openModal() {
      if (!settingsBackdrop || !settingsModal) return;

      var prevState = getModalState();

      if (settingsTrigger) {
        settingsTrigger.dataset.morphed = 'true';
        settingsTrigger.setAttribute('aria-expanded', 'true');
      }
      renderTriggerAura(0, 0, 1, 1, 0);

      settingsBackdrop.dataset.state = 'open';
      settingsBackdrop.setAttribute('aria-hidden', 'false');
      settingsModal.dataset.state = 'opening';

      // Cache exact untransformed modal, buttons, & .student-section geometry ONCE on open
      cacheModalUntransformedMetrics();

      if (prevState === 'closed') {
        var startDx = metrics.trigCx + trig.x - metrics.modalCx;
        var startDy = metrics.trigCy + trig.y - metrics.modalCy;

        modal.x = startDx;
        modal.y = startDy;
        modal.vx = 0;
        modal.vy = 0;
        modal.z = 4;
        modal.vz = 250;
        modal.morph = 0;
        modal.vmorph = 2.0;

        modal.u = -0.04;
        modal.vu = 1.2;
        modal.rotX = -10;
        modal.vrotX = 45;
        modal.rotY = 12;
        modal.vrotY = -55;
        modal.rotZ = -1.5;
        modal.vrotZ = 10;
      } else {
        modal.vx = -modal.x * 1.1;
        modal.vy = -modal.y * 0.9;
        modal.vz = Math.max(modal.vz, 0) + 160;
        modal.vmorph = 2.0;
        modal.vu = clamp(modal.vu + 1.2, -1.8, 1.8);
      }

      modal.rippleFired = false;
      modal.closeElapsed = 0;
      modal.catchFired = false;

      fireTriggerRipple(trig.x, trig.y, 0.85);
      renderModal3D(0.86);
      focusWithoutScroll(settingsClose);
      ensurePhysicsLoop();
    }

    function closeModal() {
      if (!isModalOpenOrOpening() || !settingsBackdrop || !settingsModal) {
        return;
      }

      forceCloseConfirmImmediate();
      cancelOrFinishStudentDrag(true);
      if (actionMode !== 'student') {
        setActionMode('student', { skipFocus: true, skipMetrics: true });
      }

      settingsBackdrop.dataset.state = 'closing';
      settingsModal.dataset.state = 'closing';

      if (settingsTrigger) {
        settingsTrigger.setAttribute('aria-expanded', 'false');
      }

      focusWithoutScroll(settingsTrigger);

      modal.atRest = false;
      modal.closeElapsed = 0;
      modal.closeStartX = modal.x;
      modal.closeStartY = modal.y;
      modal.closeStartZ = modal.z;
      modal.closeStartMorph = clamp(modal.morph, 0.05, 1);
      modal.closeStartRotX = modal.rotX;
      modal.closeStartRotY = modal.rotY;
      modal.catchFired = false;

      ensurePhysicsLoop();
    }

    if (settingsTrigger) {
      settingsTrigger.addEventListener('click', function () {
        if (isModalOpenOrOpening()) {
          closeModal();
        } else {
          openModal();
        }
      });
    }

    if (settingsClose) {
      settingsClose.addEventListener('click', function () {
        closeModal();
      });
    }

    if (settingsModal) {
      settingsModal.addEventListener('click', function (e) {
        if (getModalState() !== 'open') return;
        if (
          (settingsClose && settingsClose.contains(e.target)) ||
          (themeToggle && themeToggle.contains(e.target)) ||
          (studentSection && studentSection.contains(e.target))
        ) {
          return;
        }
        var nx = clamp(
          (e.clientX - metrics.modalCx) / (metrics.modalW / 2),
          -1,
          1
        );
        var ny = clamp(
          (e.clientY - metrics.modalCy) / (metrics.modalH / 2),
          -1,
          1
        );
        modal.atRest = false;
        modal.vu = clamp(modal.vu + 0.65, -1.4, 1.4);
        modal.vz -= 22;
        modal.vrotY += nx * 36;
        modal.vrotX -= ny * 32;
        fireModalRipple(0.6);
        ensurePhysicsLoop();
      });
    }

    if (settingsBackdrop) {
      settingsBackdrop.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerStartedInModal = Boolean(
          settingsModal && settingsModal.contains(e.target)
        );
      });

      settingsBackdrop.addEventListener('click', function (e) {
        var startedInside = pointerStartedInModal;
        pointerStartedInModal = false;
        if (e.target === settingsBackdrop && !startedInside) {
          closeModal();
        }
      });
    }

    function clearModalPointerOrigin() {
      if (!pointerStartedInModal) return;
      window.setTimeout(function () {
        pointerStartedInModal = false;
      }, 0);
    }

    window.addEventListener('pointerup', clearModalPointerOrigin);
    window.addEventListener('pointercancel', clearModalPointerOrigin);

    document.addEventListener('keydown', function (e) {
      if (isConfirmActive()) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          closeConfirmDialog(false);
          return;
        }
        if (e.key === 'Tab') {
          e.preventDefault();
          if (!confirmCancelBtn || !confirmAcceptBtn) return;
          var activeConfirm = document.activeElement;
          if (e.shiftKey) {
            focusWithoutScroll(
              activeConfirm === confirmAcceptBtn
                ? confirmCancelBtn
                : confirmAcceptBtn
            );
          } else {
            focusWithoutScroll(
              activeConfirm === confirmCancelBtn
                ? confirmAcceptBtn
                : confirmCancelBtn
            );
          }
          return;
        }
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          if (!confirmCancelBtn || !confirmAcceptBtn) return;
          focusWithoutScroll(
            document.activeElement === confirmCancelBtn
              ? confirmAcceptBtn
              : confirmCancelBtn
          );
          return;
        }
        return;
      }

      if (!isModalOpenOrOpening()) return;

      if (e.key === 'Escape') {
        if (dragState.mode !== 'idle') {
          e.preventDefault();
          e.stopPropagation();
          cancelOrFinishStudentDrag(true);
          return;
        }
        if (isStudentSearchOpen()) {
          e.preventDefault();
          e.stopPropagation();
          setActionMode('student', { skipFocus: true });
          focusWithoutScroll(studentSearchTrigger);
          return;
        }
        if (isClassAddFormOpen()) {
          e.preventDefault();
          e.stopPropagation();
          setActionMode('student', { skipFocus: true });
          focusWithoutScroll(classAddTrigger);
          return;
        }
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === 'Tab') {
        var focusables = getModalFocusableElements();
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        var active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !settingsModal.contains(active)) {
            e.preventDefault();
            focusWithoutScroll(last);
          }
        } else if (active === last || !settingsModal.contains(active)) {
          e.preventDefault();
          focusWithoutScroll(first);
        }
      }
    });

    /* =====================================================================
       Monochrome Day–Night Switch & Subtle Cohesive 3D Modal Nod
       ===================================================================== */
    function setTheme(theme, options) {
      var nextTheme = theme === 'dark' ? 'dark' : 'light';
      var animateThumb = Boolean(options && options.animateThumb);

      root.dataset.theme = nextTheme;

      if (themeToggle) {
        themeToggle.setAttribute(
          'aria-checked',
          nextTheme === 'dark' ? 'true' : 'false'
        );
      }

      if (themeStatusText) {
        themeStatusText.textContent =
          nextTheme === 'dark' ? 'Chế độ Tối' : 'Chế độ Sáng';
      }

      try {
        window.localStorage.setItem('theme', nextTheme);
      } catch (_err) {
        // Ignore storage errors
      }

      orbState.targetThumbX = nextTheme === 'dark' ? THUMB_TRAVEL_PX : 0;
      orbState.targetRot = nextTheme === 'dark' ? 20 : 0;

      if (animateThumb) {
        orbState.atRest = false;
        orbState.wallImpactArmed = true;
        orbState.vu = clamp(orbState.vu + 0.65, -2.0, 1.5);

        if (isModalOpenOrOpening()) {
          modal.atRest = false;
          modal.vu = clamp(modal.vu + 0.95, -1.5, 1.5);
          modal.vz -= 24;
          modal.vrotY += nextTheme === 'dark' ? 42 : -42;
          modal.vrotX -= 22;
          fireModalRipple(0.7);
        }

        ensurePhysicsLoop();
      } else {
        orbState.thumbX = orbState.targetThumbX;
        orbState.thumbVx = 0;
        orbState.rot = orbState.targetRot;
        orbState.vrot = 0;
        orbState.u = 0;
        orbState.vu = 0;
        orbState.wallImpactArmed = false;
        orbState.atRest = true;

        if (daynightThumb) {
          daynightThumb.style.transform =
            'translate3d(' + fmt(orbState.thumbX, 2) + 'px, 0px, 0px)';
        }
        if (daynightOrb) {
          daynightOrb.style.transform =
            'scale3d(1, 1, 1) rotateZ(' + fmt(orbState.rot, 2) + 'deg)';
        }
      }
    }

    function getStartupTheme() {
      try {
        var saved = window.localStorage.getItem('theme');
        if (saved === 'dark' || saved === 'light') {
          return saved;
        }
      } catch (_err) {
        // Ignore storage errors
      }
      return root.dataset.theme === 'dark' ? 'dark' : 'light';
    }

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme, { animateThumb: true });
      });

      themeToggle.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          var changedToDark = root.dataset.theme !== 'dark';
          setTheme('dark', { animateThumb: changedToDark });
          if (changedToDark) {
            switchDrop.atRest = false;
            switchDrop.vu = Math.min(switchDrop.vu, 0) - 1.1;
            switchDrop.vrotY += 38;
            ensurePhysicsLoop();
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          var changedToLight = root.dataset.theme !== 'light';
          setTheme('light', { animateThumb: changedToLight });
          if (changedToLight) {
            switchDrop.atRest = false;
            switchDrop.vu = Math.min(switchDrop.vu, 0) - 1.1;
            switchDrop.vrotY -= 38;
            ensurePhysicsLoop();
          }
        }
      });
    }

    // Initialize clean resting DOM states & startup theme
    resetButtonDropletDOM(trig, true);
    resetButtonDropletDOM(closeDrop, false);
    resetButtonDropletDOM(switchDrop, false);
    resetButtonDropletDOM(confirmCancelDrop, false);
    resetButtonDropletDOM(confirmAcceptDrop, false);
    resetModalClosedDOM();
    resetFloatingWindowClosedDOM(confirmWin);
    setTheme(getStartupTheme(), { animateThumb: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
