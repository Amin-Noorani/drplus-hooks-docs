// Presentation metadata for the PHP calls in hook-sources.js.
const categories = {
  header: ['سربرگ', 'panel-top'],
  footer: ['پاورقی', 'panel-bottom'],
  booking: ['نوبت‌دهی', 'clock-3'],
  time: ['زمان و مطب', 'history'],
  payment: ['پرداخت و رسید', 'file-text'],
  specialist: ['متخصصان', 'user'],
  profile: ['صفحه متخصص', 'panels-top-left'],
  onboard: ['ثبت‌نام متخصص', 'list'],
  hospital: ['مراکز درمانی', 'house'],
  speciality: ['تخصص‌ها', 'layers'],
  chat: ['گفتگو', 'message-square'],
  sms: ['پیامک', 'hash'],
  auth: ['احراز هویت', 'lock-keyhole'],
  plan: ['اشتراک و کیف پول', 'tags'],
  backend: ['مدیریت', 'settings-2'],
  wc: ['ووکامرس', 'shopping-bag'],
  archive: ['بایگانی', 'archive'],
  search: ['جستجو', 'search'],
  comments: ['دیدگاه‌ها', 'message-square'],
  pages: ['برگه و نوشته', 'files'],
  general: ['عمومی', 'boxes'],
};

function categoryOf(name) {
  const [, group, part] = name.split('/');
  if (!group) return name === 'drplus_cache_config' ? 'general' : 'wc';
  if (group === 'booking') {
    if (['checkout', 'receipt', 'thankyou'].includes(part)) return 'payment';
    if (
      [
        'time',
        'office_times',
        'available_time_slots',
        'hold_duration',
        'hold_countdown',
        'consultation_offices',
        'specialist_office',
      ].includes(part)
    )
      return 'time';
  }
  if (group === 'specialist' && part === 'single') return 'profile';
  if (group === 'specialists') return 'specialist';
  if (group === 'wallet') return 'plan';
  if (['page', 'post', 'single', '404', 'post_views'].includes(group)) return 'pages';
  return categories[group] ? group : 'general';
}

const terms = {
  ...Object.fromEntries(Object.entries(categories).map(([key, [label]]) => [key, label])),
  404: 'صفحه ۴۰۴',
  ajax: 'درخواست AJAX',
  pagination: 'صفحه‌بندی',
  post: 'نوشته',
  specialist: 'متخصص',
  speciality: 'تخصص',
  hospital: 'مرکز درمانی',
  form: 'فرم',
  login: 'ورود',
  lost_password: 'بازیابی رمز',
  mobile: 'شماره موبایل',
  otp: 'کد یک‌بارمصرف',
  signup: 'نام‌نویسی',
  appointments: 'نوبت‌ها',
  metabox: 'جعبه اطلاعات',
  settings: 'تنظیمات',
  services: 'خدمات',
  active_tab: 'زبانه فعال',
  row: 'ردیف',
  cancel: 'لغو',
  checkout: 'پرداخت',
  hold_countdown: 'شمارش معکوس رزرو',
  info: 'مشخصات بیمار',
  nav: 'ناوبری',
  page: 'برگه',
  patient: 'بیمار',
  receipt: 'رسید',
  specialist_office: 'مطب متخصص',
  thankyou: 'تأیید سفارش',
  time: 'انتخاب زمان',
  widget: 'ابزارک',
  book_form: 'فرم رزرو',
  consult_form: 'فرم مشاوره',
  breadcrumb: 'مسیر راهنما',
  list: 'فهرست',
  message: 'پیام',
  messages: 'پیام‌ها',
  send_box: 'کادر ارسال',
  comment: 'دیدگاه',
  reply: 'پاسخ',
  fonts: 'فونت‌ها',
  font_name: 'نام فونت',
  actions: 'عملیات',
  single: 'صفحه تکی',
  'icon-picker': 'انتخاب آیکون',
  meta: 'فراداده',
  body: 'بدنه',
  error: 'خطا',
  step: 'مرحله',
  offices: 'مطب‌ها',
  head: 'سرصفحه',
  plan: 'اشتراک',
  post_views: 'بازدید نوشته',
  main: 'بخش اصلی',
  results: 'نتایج',
  card: 'کارت',
  dashboard: 'پیشخوان',
  profile: 'پروفایل',
  save: 'ذخیره',
  specialists: 'متخصصان',
  wallet: 'کیف پول',
  topup: 'افزایش موجودی',
  'my-account': 'حساب کاربری',
  links: 'پیوندها',
  section: 'بخش',
  default_sort: 'مرتب‌سازی پیش‌فرض',
  title: 'عنوان',
  no_results: 'نبود نتیجه',
  args: 'پارامترها',
  loop: 'حلقه نوشته‌ها',
  sorts: 'گزینه‌های مرتب‌سازی',
  redirect_url: 'نشانی انتقال',
  styles: 'استایل‌ها',
  bulk_actions: 'عملیات گروهی',
  column: 'محتوای ستون',
  columns: 'ستون‌ها',
  sortable_columns: 'ستون‌های قابل مرتب‌سازی',
  views: 'نماها',
  tabs: 'زبانه‌ها',
  articles: 'مقاله‌ها',
  faqs: 'پرسش‌های متداول',
  insurances: 'بیمه‌ها',
  specialities: 'تخصص‌ها',
  save_step: 'ذخیره مرحله',
  step_content: 'محتوای مرحله',
  available_times_args: 'پارامترهای زمان‌های آزاد',
  appointment_canceled: 'لغو نوبت',
  appointment_completed: 'تکمیل نوبت',
  appointment_submitted: 'ثبت نوبت',
  filters: 'فیلترها',
  per_page: 'تعداد نوبت در هر صفحه',
  available_time_slots: 'بازه‌های آزاد',
  calculate_price: 'محاسبه هزینه',
  refund_data: 'اطلاعات بازپرداخت',
  reason_message: 'متن دلیل مراجعه',
  customer_info: 'مشخصات مشتری',
  specialist_info: 'مشخصات متخصص',
  prepared: 'آماده شدن سفارش',
  consultation_offices: 'مطب‌های مشاوره',
  hold_duration: 'مدت نگهداری نوبت به ثانیه',
  sidebar: 'ستون کناری',
  customer_data: 'داده‌های مشتری',
  submitted: 'ثبت اطلاعات',
  user_info: 'مشخصات کاربر',
  buttons: 'دکمه‌ها',
  back_url: 'نشانی بازگشت',
  office_times: 'زمان‌های مطب',
  order_book_data: 'داده‌های رزرو سفارش',
  order_statuses: 'وضعیت‌های سفارش',
  enqueue: 'بارگذاری فایل‌ها',
  send_book_sms: 'ارسال پیامک ثبت نوبت',
  send_reminder_sms: 'ارسال پیامک یادآوری',
  description: 'توضیحات',
  review: 'ارزیابی',
  transaction_info: 'مشخصات تراکنش',
  note: 'یادداشت',
  show_cancel_btn: 'نمایش دکمه لغو',
  redirect_guest: 'انتقال مهمان به فرم ورود',
  sms_vars: 'متغیرهای پیامک',
  recent: 'موارد اخیر',
  search_args: 'پارامترهای جستجو',
  search_results: 'نتایج جستجو',
  specialist_income_paid: 'پرداخت سهم متخصص',
  visit_price_text: 'متن هزینه ویزیت',
  status_changed: 'تغییر وضعیت سفارش',
  status_filters: 'فیلترهای وضعیت',
  steps: 'مراحل',
  success_actions_completed: 'پایان عملیات رزرو موفق',
  success_statuses: 'وضعیت‌های موفق',
  calendar: 'تقویم',
  slots: 'بازه‌های زمانی',
  book_offices: 'مطب‌های قابل رزرو',
  instant_chat_available: 'امکان گفتگوی فوری',
  localized_data: 'داده‌های جاوااسکریپت',
  selected: 'انتخاب نوبت',
  fields: 'فیلدها',
  parts: 'اجزا',
  separator: 'جداکننده',
  message_created: 'ایجاد پیام',
  message_sent: 'ارسال پیام',
  session_closed: 'بسته شدن گفتگو',
  session_created: 'ایجاد گفتگو',
  form_args: 'تنظیمات فرم',
  list_args: 'تنظیمات فهرست',
  active: 'فونت‌های فعال',
  default_actives: 'فونت‌های فعال پیش‌فرض',
  stylesheet: 'نشانی فایل CSS',
  content: 'محتوا',
  logo: 'لوگو',
  descriptions: 'توضیحات',
  gallery: 'گالری',
  details: 'جزئیات',
  schema: 'داده‌های ساختاریافته',
  html_cache: 'مسیر حافظه پنهان HTML',
  packs: 'بسته‌های آیکون',
  viewport: 'ویژگی viewport',
  enqueue_scripts: 'بارگذاری اسکریپت‌ها',
  code: 'کد',
  text: 'متن',
  errors: 'خطاها',
  scripts: 'اسکریپت‌ها',
  plan_data: 'اطلاعات طرح',
  debounce_interval: 'فاصله ثبت بازدید به ثانیه',
  item_args: 'مشخصات نتیجه',
  categorized_results: 'نتایج دسته‌بندی‌شده',
  sections: 'بخش‌ها',
  section_classes: 'کلاس‌های CSS بخش',
  post_type: 'نمایش سفارشی نوع نوشته',
  end_posts: 'نوشته‌های انتهایی',
  social_shares: 'پیوندهای اشتراک‌گذاری',
  gateways: 'درگاه‌ها',
  updated: 'به‌روزرسانی',
  commit: 'ثبت نهایی',
  button: 'دکمه',
  created: 'ایجاد',
  quick_access: 'دسترسی سریع',
  removed_nav_items_for_expired_plans: 'گزینه‌های حذف‌شده پس از انقضا',
  show_quick_access: 'نمایش دسترسی سریع',
  location_term_ids: 'شناسه‌های موقعیت',
  hospitals: 'مراکز درمانی',
  post_updated: 'به‌روزرسانی نوشته',
  saved: 'ذخیره اطلاعات',
  bio: 'زندگی‌نامه',
  booking_buttons: 'دکمه‌های رزرو',
  certificates: 'مدارک',
  introduction: 'معرفی',
  related: 'متخصصان مرتبط',
  reviews: 'نظرها',
  score: 'امتیاز',
  stats: 'آمار',
  office_cart: 'کارت مطب',
  related_args: 'پارامترهای متخصصان مرتبط',
  subscription_plan: 'طرح اشتراک',
  user_query_args: 'پارامترهای جستجوی کاربر',
  specialists_model: 'کوئری متخصصان',
  primary: 'محتوای اصلی',
  comment_info: 'مشخصات دیدگاه',
  icons: 'آیکون‌ها',
  section_file: 'مسیر فایل بخش',
  section_title: 'عنوان بخش',
  show_form: 'نمایش فرم',
  drplus_after_mini_cart_item_content: 'پس از محتوای هر محصول در سبد خرید کوچک',
  drplus_after_product_title: 'پس از عنوان محصول',
  drplus_cache_config: 'تنظیمات حافظه پنهان',
  drplus_product_after_description_tab: 'پس از زبانه توضیحات محصول',
  drplus_wc_comment_stars: 'ستاره‌های امتیاز دیدگاه محصول',
};
const positions = { before: 'پیش از', after: 'پس از', start: 'ابتدای', end: 'انتهای' };
function describe(pattern, type) {
  const path = pattern
    .replace(/^drplus\//, '')
    .replace(/[{}]/g, '')
    .split('/');
  let leaf = path.pop(),
    position = '';
  if (positions[leaf]) {
    position = positions[leaf];
    leaf = path.pop();
  } else if (!terms[leaf])
    leaf = leaf.replace(/^(before|after|start|end)_|_(before|after|start|end)$/, (m, p, s) => {
      position = positions[p || s];
      return '';
    });
  const subject = [position, terms[leaf] || leaf].filter(Boolean).join(' ');
  const scope = path.map((k) => terms[k] || k).join('، ');
  return (type === 'filter' ? 'تغییر ' : '') + subject + (scope ? ' در ' + scope : '');
}

// A callback can receive fewer arguments in a different template for the same hook.
const aliases = {
  'get_the_ID()': 'post_id',
  'get_current_user_id()': 'user_id',
  'get_search_query()': 'query',
  '$this->data': 'data',
  '$chat_message->id': 'message_id',
  '$chat_session->id': 'session_id',
  '$specialist->user_id': 'user_id',
  "$div_attrs['class']": 'classes',
  "$hospital_settings['services']": 'services',
  'self::get_customer_session_data()': 'customer_data',
  'Booking::get_booking_page_url()': 'redirect_url',
  '$duration_minutes * MINUTE_IN_SECONDS': 'seconds',
  HOUR_IN_SECONDS: 'seconds',
  10: 'per_page',
  true: 'enabled',
  false: 'rendered',
};
const types = {
  array:
    'options args settings actions styles columns sortable_columns tabs available_slots price_data refund_data customer_info order_book_data online_visits customer_data user_info times statuses transaction_info sms_vars book_offices localized_data default_time_slots parts active_fonts hospital_settings schema services theme_packs errors scripts steps plan categorized_results classes shares original_data data removed_nav_items location_term_ids specialist_data specialist_table_data faqs insurances specialist_offices specialist_schema stats user_query_args links buttons sections language_args book_data cart_item context status_filters nearest_date_timestamps',
  string:
    'redirect_url booking_url next_step_url message back_url receipt_note receipt_title view_type order_status old_status new_status city_slug search_name search_title status_key sender_type html separator text title post_type current_post_type search_term query column_name current_section endpoint cart_item_key product_price_text',
  int: 'seconds per_page depth total_specialists count',
  bool: 'enabled rendered is_widget new only_actives show_cancel_btn is_instant_chat_available',
  WP_Comment: 'comment',
  WC_Order: 'order',
  WC_Product: '_product',
};
const typeMap = Object.fromEntries(
  Object.entries(types).flatMap(([t, names]) => names.split(' ').map((n) => [n, t])),
);
Object.assign(typeMap, {
  show_header_actions: 'bool',
  price: 'string',
  code: 'string',
  views: 'array',
  output: 'string',
  items: 'array',
  sorts: 'array',
  selected_archive_sort: 'string',
  search_results: 'array',
  post: 'WP_Post',
  event: 'string',
  payment_context: 'WC_Checkout|WC_Order',
  checkout: 'WC_Checkout',
  post_id: 'int',
  user_id: 'int',
});
const paramLabels = {
  options: 'تنظیمات قالب',
  args: 'پارامترهای فراخوانی',
  book_data: 'اطلاعات رزرو',
  order: 'سفارش ووکامرس',
  office: 'مطب انتخابی',
  specialist: 'متخصص جاری',
  user: 'کاربر',
  user_id: 'شناسه کاربر',
  post_id: 'شناسه نوشته',
  view_type: 'نوع نمایش',
  active_step: 'مرحله فعال',
  new: 'ایجاد رکورد جدید',
  original_data: 'داده‌های اولیه',
  mode: 'حالت نمایش',
  data: 'داده‌های ورودی',
  is_widget: 'درخواست از ابزارک',
  context: 'اطلاعات تکمیلی',
  event: 'نوع رویداد پیامک',
  seconds: 'مدت بر حسب ثانیه',
  payment_context: 'شیء تسویه حساب یا سفارش',
};
function parameter(expr, i, pattern, min, filter) {
  const base = expr.split(' ?? ')[0].replace(/^(self|parent)::/, '');
  let key = aliases[base] || (/^\$\w+$/.test(base) ? base.slice(1) : '');
  if (!key) key = i ? 'context' : 'value';
  if (pattern === 'drplus/booking/checkout/after_form' && i === 1) key = 'payment_context';
  if (pattern === 'drplus/booking/sms_vars' && i === 2) key = 'event';
  if (pattern.endsWith('metabox/tabs') && i === 1) key = 'new';
  if (pattern.includes('time/selected') && i === 2) key = 'book_data';
  if (pattern.includes('time/selected') && i === 0) key = 'result';
  let type = typeMap[key] || 'mixed';
  if (expr === '[]') type = 'array';
  if (/^(?:['"]|__\(|esc_html__\(|DRPLUS_|Files::|!empty)/.test(expr)) type = 'string';
  if (/^(!in_array|!\$)/.test(expr)) type = 'bool';
  if (pattern.endsWith('specialists_model') && !i) type = 'object';
  if (pattern.endsWith('show_form') || pattern.endsWith('show_quick_access')) {
    if (!i) key = 'enabled';
  }
  const optional = i >= min;
  const value = optional
    ? 'null'
    : /^(true|false|10|HOUR_IN_SECONDS|'.*')$/.test(expr) && key !== 'event'
      ? expr
      : '—';
  const description = paramLabels[key] || terms[key] || (filter && !i ? 'مقدار ورودی فیلتر' : expr);
  return { name: '$' + key, type, description, value, optional };
}

const customExamples = {
  'drplus/header/before': `if ( is_front_page() ) {\n    echo '<aside>' . esc_html__( 'Online booking is open.', 'my-child-theme' ) . '</aside>';\n}`,
  'drplus/header/after_logo': `echo '<span class="site-tagline">' . esc_html( get_bloginfo( 'description' ) ) . '</span>';`,
  'drplus/footer/before_content': `echo '<p>© ' . esc_html( wp_date( 'Y' ) ) . '</p>';`,
  'drplus/comments/title': `return esc_html__( 'Patient reviews', 'my-child-theme' );`,
  'drplus/comments/list_args': `$value['avatar_size'] = 48;\nreturn $value;`,
  'drplus/booking/appointments/per_page': `return 20;`,
  'drplus/booking/hold_duration': `return max( $seconds, 5 * MINUTE_IN_SECONDS );`,
  'drplus/booking/specialist/search_args': `$value['number'] = 12;\nreturn $value;`,
  'drplus/specialist/single/related_args': `$value['limit'] = 4;\nreturn $value;`,
  'drplus/specialist/card/button': `$value['text'] = __( 'Book a visit', 'my-child-theme' );\nreturn $value;`,
  'drplus/search/main/section_classes': `$classes[] = 'custom-results';\nreturn $classes;`,
  'drplus/breadcrumb/separator': `return ' / ';`,
  'drplus/post_views/debounce_interval': `return 2 * HOUR_IN_SECONDS;`,
  'drplus/archive/pagination/args': `$value['mid_size'] = 2;\nreturn $value;`,
  'drplus/booking/appointment_canceled': `wp_cache_delete( 'available_slots', 'my_booking_cache' );`,
};
function buildHook([raw, type, since, sites, expressions]) {
  const name = raw.replace("{$data['section']}", '{section}').replaceAll('{$', '{');
  const id = name.replaceAll('/', '--').replace(/[{}]/g, '');
  const locations = sites.map(([file, line, call, count]) => ({ file, line, call, count }));
  const filter = type === 'filter',
    min = Math.min(...locations.map((l) => l.count));
  const parameters = expressions.map((expr, i) => parameter(expr, i, name, min, filter));
  const args = parameters.map((p) => p.name);
  const signature = parameters.map((p) => p.name + (p.optional ? ' = null' : '')).join(', ');
  const concrete = name
    .replace('{section}', 'personal')
    .replace('{active_tab}', 'services')
    .replace('{post_type}', 'post')
    .replace('{font_name}', 'IRANYekanX');
  const description = describe(name, type);
  const context = [
    description +
      '؛ ' +
      (filter
        ? 'آرگومان اول مقداری است که نتیجه تابع شما جایگزین آن می‌شود.'
        : 'تابع شما در هر بار رسیدن به این نقطه از کد اجرا می‌شود.'),
  ];
  if (name.startsWith('drplus/header/'))
    context.push(
      'این نقطه فقط هنگام نمایش سربرگ پیش‌فرض دکتر پلاس فعال است. اگر سربرگ غیرفعال باشد یا المنتور آن را جایگزین کند، اجرا نمی‌شود.',
    );
  if (name === 'drplus/booking/hold_duration')
    context.push(
      'پس از فیلتر، مقدار به عدد صحیح مثبت تبدیل می‌شود و قالب آن را بین یک دقیقه و یک روز محدود می‌کند.',
    );
  if (name === 'drplus/archive/default_sort')
    context.push(
      'یکی از کلیدهای آرایه مرتب‌سازی را برگردانید. انتخاب کاربر در پارامتر orderby می‌تواند این مقدار را تغییر دهد.',
    );
  if (name === 'drplus/icon-picker/packs')
    context.push(
      'مقدار static::$project_slug در کلاس DrPlus\\Utils برابر drplus است. نام کامل فیلتر در زمان اجرا ساخته می‌شود.',
    );
  if (name === 'drplus/booking/receipt/title' || name === 'drplus/booking/receipt/note')
    context.push('اگر خروجی رشته نباشد، قالب متن را با رشته خالی جایگزین می‌کند.');
  if (name === 'drplus/speciality/single/specialists_model')
    context.push('شرط‌ها و ترتیب را روی شیء کوئری اعمال کنید. قالب پس از فیلتر متد get را فراخوانی می‌کند.');
  if (name !== concrete)
    context.push(`نام پویا است. بخش داخل آکولاد را با مقدار واقعی جایگزین کنید؛ مانند ${concrete}.`);
  if (min < args.length)
    context.push(
      'تعداد آرگومان‌ها بسته به مسیر اجرا متفاوت است. برای آرگومان‌های انتهایی مقدار پیش‌فرض در نظر بگیرید.',
    );
  if (name.endsWith('checkout/after_form') && name.includes('/booking/'))
    context.push('آرگومان دوم در فرم تسویه حساب $checkout و در فرم پرداخت $order است.');
  if (name.endsWith('/sms_vars'))
    context.push('رویدادهای قابل تشخیص: cancel، submitted و submitted_patient.');
  if (name.includes('{post_type}'))
    context.push('فقط اگر نمایش نتیجه را خودتان انجام داده‌اید، مقدار true برگردانید.');
  const example = (title, body) => ({
    title,
    code: `add_${type}( '${concrete}', function (${signature ? ' ' + signature + ' ' : ''}) {\n    ${body.replaceAll('\n', '\n    ')}\n}, 10, ${args.length} );`,
  });
  const examples = [
    example(
      'ثبت تابع',
      filter
        ? `// Preserve the value until a change is needed.\nreturn ${args[0]};`
        : `if ( defined( 'WP_DEBUG' ) && WP_DEBUG ) {\n    error_log( current_action() );\n}`,
    ),
  ];
  if (customExamples[name]) examples.unshift(example('سفارشی‌سازی', customExamples[name]));
  return {
    id,
    name,
    type,
    since,
    category: categoryOf(name),
    locations,
    source: locations[0].file,
    priority: 10,
    description,
    context: context.join(' '),
    parameters,
    arguments: args,
    examples,
    deprecated: false,
    returnValue: filter ? { type: parameters[0].type, text: 'مقدار ورودی' } : null,
    changelog: [
      {
        version: since,
        text:
          since === 'current'
            ? 'در کد فعلی موجود است؛ در برچسب‌های انتشار بررسی‌شده یافت نشد.'
            : 'نخستین مشاهده در برچسب‌های بررسی‌شده مخزن؛ نسخه دقیق معرفی ممکن است قدیمی‌تر باشد.',
      },
    ],
  };
}
const hooks = hookSources.map(buildHook);
const order = Object.keys(categories);
hooks.sort(
  (a, b) =>
    order.indexOf(a.category) - order.indexOf(b.category) ||
    a.source.localeCompare(b.source) ||
    a.locations[0].line - b.locations[0].line,
);
for (const h of hooks) {
  const neighbors = hooks.filter((other) => other !== h && other.category === h.category);
  const score = (other) =>
    (other.source === h.source ? 100 : 0) - Math.abs(h.locations[0].line - other.locations[0].line) / 1000;
  h.related = neighbors.sort((a, b) => score(b) - score(a)).map((other) => other.id);
}
