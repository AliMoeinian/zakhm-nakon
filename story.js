(() => {
  const api = 'https://script.google.com/macros/s/AKfycbzWceuKY4KwhziLQ1XNJRZJFcFrXcOb3A_fqE8RgQZ5jviKGKXFu4gWiiHBoWqbBG37/exec';
  const get = id => document.getElementById(id);
  const dialog = get('story');
  const form = get('story-form');
  const submit = form.querySelector('[type=submit]');
  const result = get('story-result');
  const list = get('story-list');
  const feedback = get('story-feedback');
  const more = get('story-more');
  const section = get('community-stories');
  let sending = false, submitted = false, loading = false, visible = false;
  let stories = [], limit = 4, refreshed = 0;

  async function request(options = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(api, { ...options, credentials:'omit', cache:'no-store',
        referrerPolicy:'no-referrer', signal:controller.signal });
      if (!response.ok) throw new Error('network');
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  function closeDialog() {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }
    dialog.classList.add('is-closing');
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      dialog.removeEventListener('animationend', onEnd);
      dialog.classList.remove('is-closing');
      if (dialog.open) dialog.close();
    };
    const onEnd = event => {
      if (event.target === dialog) done();
    };
    dialog.addEventListener('animationend', onEnd);
    setTimeout(done, 320);
  }
  get('open-story').onclick = () => {
    dialog.classList.remove('is-closing');
    dialog.showModal();
  };
  get('close-story').onclick = closeDialog;
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeDialog();
  });
  dialog.addEventListener('close', () => {
    if (submitted) {
      submitted = false;
      result.textContent = '';
      submit.textContent = 'ارسال برای بررسی';
    }
  });
  form.elements.story.oninput = event => {
    event.target.setCustomValidity(event.target.value.trim() ? '' : 'تجربه‌ات رو بنویس.');
  };
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    if (submitted) return dialog.close();
    const body = new URLSearchParams(new FormData(form));
    sending = true;
    const fields = [...form.querySelectorAll('textarea,input,button[type=submit]')];
    fields.forEach(field => field.disabled = true);
    submit.textContent = 'در حال ارسال…';
    result.textContent = '';
    try {
      const data = await request({method:'POST', body});
      if (data.ok === true) {
        form.reset();
        submitted = true;
        result.textContent = data.duplicate ? 'این تجربه قبلاً ثبت شده و منتظر بررسیه.' :
          'تجربه‌ات ثبت شد! بعد از تأیید، همین‌جا منتشر می‌شه.';
      } else {
        result.textContent = data.error === 'busy' ? 'صف شلوغه. یک دقیقه دیگه دوباره امتحان کن.' :
          data.error === 'invalid' ? 'متن تجربه و گزینه‌های فرم رو بررسی کن.' : 'ثبت تأیید نشد. کمی بعد دوباره امتحان کن.';
      }
    } catch {
      result.textContent = 'تأیید ثبت به دستمون نرسید. ممکنه ارسال شده باشه. اتصال اینترنتت رو بررسی کن.';
    } finally {
      sending = false;
      fields.forEach(field => field.disabled = false);
      submit.textContent = submitted ? 'بستن' : 'ارسال برای بررسی';
      if (dialog.open) result.focus();
      else feedback.textContent = result.textContent;
    }
  });
  form.addEventListener('input', () => {
    if (!sending) {
      submitted = false;
      submit.textContent = 'ارسال برای بررسی';
      result.textContent = '';
    }
  });
  function render() {
    const cards = stories.slice(0,limit).map(item => {
      const card = document.createElement('article');
      card.className = 'brutal-card rounded-2xl p-5 text-ink';
      const rating = document.createElement('strong');
      rating.textContent = 'تجربهٔ ' + item.rating;
      const text = document.createElement('p');
      text.dir = 'auto';
      text.textContent = item.story;
      const name = document.createElement('footer');
      name.textContent = [item.author || 'ناشناس',item.company].filter(Boolean).join(' • ');
      card.append(rating, text, name);
      return card;
    });
    list.replaceChildren(...cards);
    more.hidden = limit >= stories.length;
  }
  more.onclick = () => { limit += 4; render(); };
  async function refresh() {
    if (loading || !visible || document.hidden || Date.now()-refreshed < 30000) return;
    loading = true;
    if (!list.childElementCount) feedback.textContent = 'داریم تجربه‌ها رو می‌خونیم…';
    try {
      const data = await request();
      if (data.ok !== true || !Array.isArray(data.stories)) throw new Error('invalid');
      stories = data.stories;
      render();
      refreshed = Date.now();
      feedback.textContent = '';
    } catch {
      feedback.textContent = 'فعلاً نمی‌تونیم تجربه‌ها رو به‌روز کنیم. ';
      const retry = document.createElement('button');
      retry.textContent = 'تلاش دوباره';
      retry.className = 'underline font-bold';
      retry.onclick = refresh;
      feedback.append(retry);
    } finally { loading = false; }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) refresh();
  }, {rootMargin:'250px'}).observe(section);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
})();
