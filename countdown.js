/* ===== Global Exam Countdown Widget (Paradigm Theme) ===== */
(function() {
  const EXAM_SCHEDULE = [
    {
      code: "IT0035",
      room: "F507",
      dateStr: "Dec 1, 9:00 AM",
      start: new Date(2026, 11, 1, 9, 0, 0),
      end: new Date(2026, 11, 1, 11, 0, 0)
    },
    {
      code: "IT0049",
      room: "F711",
      dateStr: "Dec 1, 5:00 PM",
      start: new Date(2026, 11, 1, 17, 0, 0),
      end: new Date(2026, 11, 1, 19, 0, 0)
    },
    {
      code: "IT0015",
      room: "F503",
      dateStr: "Dec 2, 3:00 PM",
      start: new Date(2026, 11, 2, 15, 0, 0),
      end: new Date(2026, 11, 2, 17, 0, 0)
    },
    {
      code: "GED0083",
      room: "F711",
      dateStr: "Dec 2, 7:00 PM",
      start: new Date(2026, 11, 2, 19, 0, 0),
      end: new Date(2026, 11, 2, 21, 0, 0)
    }
  ];

  function getActiveOrNextExam() {
    const now = new Date();
    // 1. Is any exam ongoing right now?
    for (const exam of EXAM_SCHEDULE) {
      if (now >= exam.start && now < exam.end) {
        return { exam, status: 'ongoing' };
      }
    }
    // 2. Otherwise find the closest upcoming exam
    for (const exam of EXAM_SCHEDULE) {
      if (now < exam.start) {
        return { exam, status: 'upcoming' };
      }
    }
    // 3. All exams finished
    return { exam: EXAM_SCHEDULE[EXAM_SCHEDULE.length - 1], status: 'finished' };
  }

  function formatDiff(ms) {
    if (ms <= 0) return "00:00:00";
    const totalSec = Math.floor(ms / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (d > 0) {
      return `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
    }
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
  }

  function createWidget() {
    const container = document.createElement('div');
    container.className = 'paradigm-countdown-widget';
    container.innerHTML = `
      <div class="countdown-pill" id="countdownPill" title="Click to view full exam schedule">
        <span class="countdown-pulse-dot"></span>
        <div class="countdown-meta">
          <span class="countdown-label" id="countdownLabel">EXAM COUNTDOWN</span>
          <span class="countdown-timer" id="countdownTimer">--:--:--</span>
        </div>
        <span class="countdown-toggle-icon">▾</span>
      </div>
      <div class="countdown-dropdown hidden" id="countdownDropdown">
        <div class="countdown-dropdown-header">
          <span class="schedule-badge">FINALS SCHEDULE</span>
          <h4>Live Exam Schedule</h4>
        </div>
        <div class="schedule-list">
          <div class="schedule-date-group">December 1, 2026</div>
          <div class="schedule-item" data-code="IT0035">
            <div class="item-left">
              <span class="item-code">IT0035</span>
              <span class="item-room">[F507]</span>
            </div>
            <div class="item-right">
              <span class="item-time">9:00 AM - 11:00 AM</span>
              <span class="item-status" id="status-IT0035"></span>
            </div>
          </div>
          <div class="schedule-item" data-code="IT0049">
            <div class="item-left">
              <span class="item-code">IT0049</span>
              <span class="item-room">[F711]</span>
            </div>
            <div class="item-right">
              <span class="item-time">5:00 PM - 7:00 PM</span>
              <span class="item-status" id="status-IT0049"></span>
            </div>
          </div>

          <div class="schedule-date-group">December 2, 2026</div>
          <div class="schedule-item" data-code="IT0015">
            <div class="item-left">
              <span class="item-code">IT0015</span>
              <span class="item-room">[F503]</span>
            </div>
            <div class="item-right">
              <span class="item-time">3:00 PM - 5:00 PM</span>
              <span class="item-status" id="status-IT0015"></span>
            </div>
          </div>
          <div class="schedule-item" data-code="GED0083">
            <div class="item-left">
              <span class="item-code">GED0083</span>
              <span class="item-room">[F711]</span>
            </div>
            <div class="item-right">
              <span class="item-time">7:00 PM - 9:00 PM</span>
              <span class="item-status" id="status-GED0083"></span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Placement: check if .header-right exists (in exam simulators), else in .dashboard-header
    const headerRight = document.querySelector('.header-right');
    const dashHeader = document.querySelector('.dashboard-header');

    if (headerRight) {
      headerRight.insertBefore(container, headerRight.firstChild);
    } else if (dashHeader) {
      dashHeader.appendChild(container);
    } else {
      document.body.appendChild(container);
    }

    // Toggle dropdown
    const pill = container.querySelector('#countdownPill');
    const dropdown = container.querySelector('#countdownDropdown');
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        dropdown.classList.add('hidden');
      }
    });

    // Tick loop
    function updateCountdown() {
      const now = new Date();
      const { exam, status } = getActiveOrNextExam();
      const labelEl = container.querySelector('#countdownLabel');
      const timerEl = container.querySelector('#countdownTimer');

      if (status === 'ongoing') {
        const msLeft = exam.end - now;
        labelEl.textContent = `${exam.code} ${exam.room} • ONGOING`;
        labelEl.classList.add('is-ongoing');
        timerEl.textContent = `${formatDiff(msLeft)} left`;
      } else if (status === 'upcoming') {
        const msLeft = exam.start - now;
        labelEl.textContent = `${exam.code} ${exam.room} in`;
        labelEl.classList.remove('is-ongoing');
        timerEl.textContent = formatDiff(msLeft);
      } else {
        labelEl.textContent = 'ALL EXAMS COMPLETED';
        timerEl.textContent = '00:00:00';
      }

      // Update item statuses in dropdown
      EXAM_SCHEDULE.forEach(item => {
        const statusEl = container.querySelector(`#status-${item.code}`);
        const rowEl = container.querySelector(`.schedule-item[data-code="${item.code}"]`);
        if (!statusEl) return;
        if (now >= item.end) {
          statusEl.textContent = 'Done';
          statusEl.className = 'item-status status-done';
          if (rowEl) rowEl.classList.remove('active-exam');
        } else if (now >= item.start && now < item.end) {
          statusEl.textContent = 'Ongoing';
          statusEl.className = 'item-status status-ongoing';
          if (rowEl) rowEl.classList.add('active-exam');
        } else {
          statusEl.textContent = formatDiff(item.start - now);
          statusEl.className = 'item-status status-upcoming';
          if (rowEl) rowEl.classList.remove('active-exam');
        }
      });
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createWidget);
  } else {
    createWidget();
  }
})();
