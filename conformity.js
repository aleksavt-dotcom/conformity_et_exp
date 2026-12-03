/******************* 
 * Conformity *
 *******************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.4.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'conformity';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('white'),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(cam_setupRoutineBegin());
flowScheduler.add(cam_setupRoutineEachFrame());
flowScheduler.add(cam_setupRoutineEnd());
flowScheduler.add(calibRoutineBegin());
flowScheduler.add(calibRoutineEachFrame());
flowScheduler.add(calibRoutineEnd());
flowScheduler.add(prac_instrRoutineBegin());
flowScheduler.add(prac_instrRoutineEachFrame());
flowScheduler.add(prac_instrRoutineEnd());
const prac_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(prac_loopLoopBegin(prac_loopLoopScheduler));
flowScheduler.add(prac_loopLoopScheduler);
flowScheduler.add(prac_loopLoopEnd);





flowScheduler.add(main_instrRoutineBegin());
flowScheduler.add(main_instrRoutineEachFrame());
flowScheduler.add(main_instrRoutineEnd());
const block1LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(block1LoopBegin(block1LoopScheduler));
flowScheduler.add(block1LoopScheduler);
flowScheduler.add(block1LoopEnd);






flowScheduler.add(break_pauseRoutineBegin());
flowScheduler.add(break_pauseRoutineEachFrame());
flowScheduler.add(break_pauseRoutineEnd());
flowScheduler.add(b2_instrRoutineBegin());
flowScheduler.add(b2_instrRoutineEachFrame());
flowScheduler.add(b2_instrRoutineEnd());
const block2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(block2LoopBegin(block2LoopScheduler));
flowScheduler.add(block2LoopScheduler);
flowScheduler.add(block2LoopEnd);




flowScheduler.add(goodbyeRoutineBegin());
flowScheduler.add(goodbyeRoutineEachFrame());
flowScheduler.add(goodbyeRoutineEnd());
flowScheduler.add(save_dataRoutineBegin());
flowScheduler.add(save_dataRoutineEachFrame());
flowScheduler.add(save_dataRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'conditions/practice.xlsx', 'path': 'conditions/practice.xlsx'},
    {'name': 'stimuli_pilot/practice/practice_1.png', 'path': 'stimuli_pilot/practice/practice_1.png'},
    {'name': 'stimuli_pilot/practice/practice_2.png', 'path': 'stimuli_pilot/practice/practice_2.png'},
    {'name': 'stimuli_pilot/practice/practice_3.png', 'path': 'stimuli_pilot/practice/practice_3.png'},
    {'name': 'stimuli_pilot/practice/practice_4.png', 'path': 'stimuli_pilot/practice/practice_4.png'},
    {'name': 'conditions/shirts.xlsx', 'path': 'conditions/shirts.xlsx'},
    {'name': 'stimuli_pilot/shirt_01.png', 'path': 'stimuli_pilot/shirt_01.png'},
    {'name': 'stimuli_pilot/shirt_02.png', 'path': 'stimuli_pilot/shirt_02.png'},
    {'name': 'stimuli_pilot/shirt_03.png', 'path': 'stimuli_pilot/shirt_03.png'},
    {'name': 'stimuli_pilot/shirt_04.png', 'path': 'stimuli_pilot/shirt_04.png'},
    {'name': 'stimuli_pilot/shirt_05.png', 'path': 'stimuli_pilot/shirt_05.png'},
    {'name': 'stimuli_pilot/shirt_06.png', 'path': 'stimuli_pilot/shirt_06.png'},
    {'name': 'stimuli_pilot/shirt_07.png', 'path': 'stimuli_pilot/shirt_07.png'},
    {'name': 'stimuli_pilot/shirt_08.png', 'path': 'stimuli_pilot/shirt_08.png'},
    {'name': 'stimuli_pilot/shirt_09.png', 'path': 'stimuli_pilot/shirt_09.png'},
    {'name': 'stimuli_pilot/shirt_10.png', 'path': 'stimuli_pilot/shirt_10.png'},
    {'name': 'stimuli_pilot/shirt_11.png', 'path': 'stimuli_pilot/shirt_11.png'},
    {'name': 'stimuli_pilot/shirt_12.png', 'path': 'stimuli_pilot/shirt_12.png'},
    {'name': 'stimuli_pilot/shirt_13.png', 'path': 'stimuli_pilot/shirt_13.png'},
    {'name': 'stimuli_pilot/shirt_14.png', 'path': 'stimuli_pilot/shirt_14.png'},
    {'name': 'stimuli_pilot/shirt_15.png', 'path': 'stimuli_pilot/shirt_15.png'},
    {'name': 'stimuli_pilot/shirt_16.png', 'path': 'stimuli_pilot/shirt_16.png'},
    {'name': 'stimuli_pilot/shirt_17.png', 'path': 'stimuli_pilot/shirt_17.png'},
    {'name': 'stimuli_pilot/shirt_18.png', 'path': 'stimuli_pilot/shirt_18.png'},
    {'name': 'stimuli_pilot/shirt_19.png', 'path': 'stimuli_pilot/shirt_19.png'},
    {'name': 'stimuli_pilot/shirt_20.png', 'path': 'stimuli_pilot/shirt_20.png'},
    {'name': 'stimuli_pilot/shirt_21.png', 'path': 'stimuli_pilot/shirt_21.png'},
    {'name': 'stimuli_pilot/shirt_22.png', 'path': 'stimuli_pilot/shirt_22.png'},
    {'name': 'stimuli_pilot/shirt_23.png', 'path': 'stimuli_pilot/shirt_23.png'},
    {'name': 'stimuli_pilot/shirt_24.png', 'path': 'stimuli_pilot/shirt_24.png'},
    {'name': 'stimuli_pilot/shirt_25.png', 'path': 'stimuli_pilot/shirt_25.png'},
    {'name': 'stimuli_pilot/shirt_26.png', 'path': 'stimuli_pilot/shirt_26.png'},
    {'name': 'stimuli_pilot/shirt_27.png', 'path': 'stimuli_pilot/shirt_27.png'},
    {'name': 'stimuli_pilot/shirt_28.png', 'path': 'stimuli_pilot/shirt_28.png'},
    {'name': 'stimuli_pilot/shirt_29.png', 'path': 'stimuli_pilot/shirt_29.png'},
    {'name': 'stimuli_pilot/shirt_30.png', 'path': 'stimuli_pilot/shirt_30.png'},
    {'name': 'stimuli_pilot/shirt_31.png', 'path': 'stimuli_pilot/shirt_31.png'},
    {'name': 'stimuli_pilot/shirt_32.png', 'path': 'stimuli_pilot/shirt_32.png'},
    {'name': 'stimuli_pilot/shirt_33.png', 'path': 'stimuli_pilot/shirt_33.png'},
    {'name': 'stimuli_pilot/shirt_34.png', 'path': 'stimuli_pilot/shirt_34.png'},
    {'name': 'stimuli_pilot/shirt_35.png', 'path': 'stimuli_pilot/shirt_35.png'},
    {'name': 'stimuli_pilot/shirt_36.png', 'path': 'stimuli_pilot/shirt_36.png'},
    {'name': 'stimuli_pilot/shirt_37.png', 'path': 'stimuli_pilot/shirt_37.png'},
    {'name': 'stimuli_pilot/shirt_38.png', 'path': 'stimuli_pilot/shirt_38.png'},
    {'name': 'stimuli_pilot/shirt_39.png', 'path': 'stimuli_pilot/shirt_39.png'},
    {'name': 'stimuli_pilot/shirt_40.png', 'path': 'stimuli_pilot/shirt_40.png'},
    {'name': 'stimuli_pilot/shirt_41.png', 'path': 'stimuli_pilot/shirt_41.png'},
    {'name': 'stimuli_pilot/shirt_42.png', 'path': 'stimuli_pilot/shirt_42.png'},
    {'name': 'stimuli_pilot/shirt_43.png', 'path': 'stimuli_pilot/shirt_43.png'},
    {'name': 'stimuli_pilot/shirt_44.png', 'path': 'stimuli_pilot/shirt_44.png'},
    {'name': 'stimuli_pilot/shirt_45.png', 'path': 'stimuli_pilot/shirt_45.png'},
    {'name': 'stimuli_pilot/shirt_46.png', 'path': 'stimuli_pilot/shirt_46.png'},
    {'name': 'stimuli_pilot/shirt_47.png', 'path': 'stimuli_pilot/shirt_47.png'},
    {'name': 'stimuli_pilot/shirt_48.png', 'path': 'stimuli_pilot/shirt_48.png'},
    {'name': 'conditions/shirts.xlsx', 'path': 'conditions/shirts.xlsx'},
    {'name': 'stimuli_pilot/shirt_01.png', 'path': 'stimuli_pilot/shirt_01.png'},
    {'name': 'stimuli_pilot/shirt_02.png', 'path': 'stimuli_pilot/shirt_02.png'},
    {'name': 'stimuli_pilot/shirt_03.png', 'path': 'stimuli_pilot/shirt_03.png'},
    {'name': 'stimuli_pilot/shirt_04.png', 'path': 'stimuli_pilot/shirt_04.png'},
    {'name': 'stimuli_pilot/shirt_05.png', 'path': 'stimuli_pilot/shirt_05.png'},
    {'name': 'stimuli_pilot/shirt_06.png', 'path': 'stimuli_pilot/shirt_06.png'},
    {'name': 'stimuli_pilot/shirt_07.png', 'path': 'stimuli_pilot/shirt_07.png'},
    {'name': 'stimuli_pilot/shirt_08.png', 'path': 'stimuli_pilot/shirt_08.png'},
    {'name': 'stimuli_pilot/shirt_09.png', 'path': 'stimuli_pilot/shirt_09.png'},
    {'name': 'stimuli_pilot/shirt_10.png', 'path': 'stimuli_pilot/shirt_10.png'},
    {'name': 'stimuli_pilot/shirt_11.png', 'path': 'stimuli_pilot/shirt_11.png'},
    {'name': 'stimuli_pilot/shirt_12.png', 'path': 'stimuli_pilot/shirt_12.png'},
    {'name': 'stimuli_pilot/shirt_13.png', 'path': 'stimuli_pilot/shirt_13.png'},
    {'name': 'stimuli_pilot/shirt_14.png', 'path': 'stimuli_pilot/shirt_14.png'},
    {'name': 'stimuli_pilot/shirt_15.png', 'path': 'stimuli_pilot/shirt_15.png'},
    {'name': 'stimuli_pilot/shirt_16.png', 'path': 'stimuli_pilot/shirt_16.png'},
    {'name': 'stimuli_pilot/shirt_17.png', 'path': 'stimuli_pilot/shirt_17.png'},
    {'name': 'stimuli_pilot/shirt_18.png', 'path': 'stimuli_pilot/shirt_18.png'},
    {'name': 'stimuli_pilot/shirt_19.png', 'path': 'stimuli_pilot/shirt_19.png'},
    {'name': 'stimuli_pilot/shirt_20.png', 'path': 'stimuli_pilot/shirt_20.png'},
    {'name': 'stimuli_pilot/shirt_21.png', 'path': 'stimuli_pilot/shirt_21.png'},
    {'name': 'stimuli_pilot/shirt_22.png', 'path': 'stimuli_pilot/shirt_22.png'},
    {'name': 'stimuli_pilot/shirt_23.png', 'path': 'stimuli_pilot/shirt_23.png'},
    {'name': 'stimuli_pilot/shirt_24.png', 'path': 'stimuli_pilot/shirt_24.png'},
    {'name': 'stimuli_pilot/shirt_25.png', 'path': 'stimuli_pilot/shirt_25.png'},
    {'name': 'stimuli_pilot/shirt_26.png', 'path': 'stimuli_pilot/shirt_26.png'},
    {'name': 'stimuli_pilot/shirt_27.png', 'path': 'stimuli_pilot/shirt_27.png'},
    {'name': 'stimuli_pilot/shirt_28.png', 'path': 'stimuli_pilot/shirt_28.png'},
    {'name': 'stimuli_pilot/shirt_29.png', 'path': 'stimuli_pilot/shirt_29.png'},
    {'name': 'stimuli_pilot/shirt_30.png', 'path': 'stimuli_pilot/shirt_30.png'},
    {'name': 'stimuli_pilot/shirt_31.png', 'path': 'stimuli_pilot/shirt_31.png'},
    {'name': 'stimuli_pilot/shirt_32.png', 'path': 'stimuli_pilot/shirt_32.png'},
    {'name': 'stimuli_pilot/shirt_33.png', 'path': 'stimuli_pilot/shirt_33.png'},
    {'name': 'stimuli_pilot/shirt_34.png', 'path': 'stimuli_pilot/shirt_34.png'},
    {'name': 'stimuli_pilot/shirt_35.png', 'path': 'stimuli_pilot/shirt_35.png'},
    {'name': 'stimuli_pilot/shirt_36.png', 'path': 'stimuli_pilot/shirt_36.png'},
    {'name': 'stimuli_pilot/shirt_37.png', 'path': 'stimuli_pilot/shirt_37.png'},
    {'name': 'stimuli_pilot/shirt_38.png', 'path': 'stimuli_pilot/shirt_38.png'},
    {'name': 'stimuli_pilot/shirt_39.png', 'path': 'stimuli_pilot/shirt_39.png'},
    {'name': 'stimuli_pilot/shirt_40.png', 'path': 'stimuli_pilot/shirt_40.png'},
    {'name': 'stimuli_pilot/shirt_41.png', 'path': 'stimuli_pilot/shirt_41.png'},
    {'name': 'stimuli_pilot/shirt_42.png', 'path': 'stimuli_pilot/shirt_42.png'},
    {'name': 'stimuli_pilot/shirt_43.png', 'path': 'stimuli_pilot/shirt_43.png'},
    {'name': 'stimuli_pilot/shirt_44.png', 'path': 'stimuli_pilot/shirt_44.png'},
    {'name': 'stimuli_pilot/shirt_45.png', 'path': 'stimuli_pilot/shirt_45.png'},
    {'name': 'stimuli_pilot/shirt_46.png', 'path': 'stimuli_pilot/shirt_46.png'},
    {'name': 'stimuli_pilot/shirt_47.png', 'path': 'stimuli_pilot/shirt_47.png'},
    {'name': 'stimuli_pilot/shirt_48.png', 'path': 'stimuli_pilot/shirt_48.png'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var welcome_txt;
var welcome_key;
var cam_setupClock;
var cam_dummy;
var calibClock;
var cal_dummy;
var prac_instrClock;
var text_instr;
var prac_instr_keys;
var fixClock;
var fix_txt;
var shirtClock;
var shirt_img;
var ratingClock;
var rate_prompt;
var rate_key;
var feedbackClock;
var fb_dummy;
var main_instrClock;
var main_instr_text;
var main_instr_keys;
var break_pauseClock;
var break_pause_text;
var break_pause_keys;
var b2_instrClock;
var b2_instr_text;
var b2_instr_keys;
var goodbyeClock;
var goodbye_text;
var goodbye_keys;
var save_dataClock;
var save_txt;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  welcome_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_txt',
    text: 'Добро пожаловать!\n\nВесь эксперимент займёт примерно 15–20 минут, включая настройку камеры, тренировку и короткий перерыв.\n\nДля участия нужны компьютер или ноутбук с веб-камерой и браузер Google Chrome. Участвовать можно только без очков. Камера нужна, чтобы определять направление взгляда. Видео никуда не отправляется и не сохраняется, записываются только координаты взгляда на экране.\n\nСядьте удобно перед экраном, на расстоянии вытянутой руки, и старайтесь не двигать головой во время заданий.\n\nНажмите ПРОБЕЛ, чтобы продолжить.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  welcome_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  {
  // ======== НАСТРОЙКИ ========
  window.DATAPIPE_ID   = '7hxY8QUajBmo';   // ID нового эксперимента в DataPipe
  window.WEBGAZER_URL  = 'https://cdn.jsdelivr.net/npm/webgazer@3.5.3/dist/webgazer.js';
  window.FACEMESH_PATH = 'https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619';
  window.VAL_MAX_ERR   = 0.25;  // макс. средняя ошибка взгляда (в долях высоты экрана)
  window.VAL_MIN_VACC  = 0.80;  // мин. доля взглядов в правильной половине (верх/низ)
  window.MAX_ATTEMPTS  = 3;     // попыток калибровки
  window.RECAL_AT      = 24;    // донастройка после 24-й пробы
  window.N_CLICKS_FULL = 5;  window.N_CLICKS_MID = 3;
  
  // ======== состояние ========
  window.phase = 'init';
  window.b1_done = 0; window.recal_done = false;
  window.tinfo = {}; window.q = {up: 8, down: 8};
  window.gz_on = false; window.gz_buf = []; window.gz_null = 0; window.gz_t0 = 0;
  window.val_hist = []; window.cur_val_err = ''; window.cur_val_vacc = ''; window.n_calib = 0;
  window.init_pass = ''; window.mid_pass = '';
  window.n_hidden = 0; window.n_fs_exit = 0;
  document.addEventListener('visibilitychange', () => { if (document.hidden) window.n_hidden++; });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) window.n_fs_exit++; });
  
  window.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 16 конфликт / 16 совпадение / 16 без группы — случайно по позициям проб
  window.cond_seq = window.shuffle([].concat(Array(16).fill('conflict'), Array(16).fill('match'), Array(16).fill('none')));
  window.h2px = (x, y) => [window.innerWidth / 2 + x * window.innerHeight, window.innerHeight / 2 - y * window.innerHeight];
  window.wgCall = fn => { try { fn(); } catch (e) { console.warn(e); } };
  
  // ======== загрузка WebGazer ========
  window.et_loaded = false; window.et_error = '';
  const s = document.createElement('script');
  s.src = window.WEBGAZER_URL; s.async = true;
  s.onload  = () => { window.et_loaded = true; };
  s.onerror = () => { window.et_error = 'не удалось загрузить WebGazer'; };
  document.head.appendChild(s);
  
  // ======== приём точек взгляда (пиксели → единицы height) ========
  window.onGaze = function (data, ts) {
    if (!window.gz_on) return;
    if (!data) { window.gz_null++; return; }
    const W = window.innerWidth, H = window.innerHeight;
    window.gz_buf.push({t: performance.now(), x: (data.x - W / 2) / H, y: (H / 2 - data.y) / H});
  };
  
  // ======== графика ========
  const C = c => new util.Color(c);
  const win = psychoJS.window;
  window.mkText = (name, pos, h, wrap) => new visual.TextStim({win: win, name: name, text: ' ', font: 'Arial',
      units: 'height', pos: pos, height: h, wrapWidth: wrap || 1.3, color: C('black'), opacity: 1, depth: -30});
  
  // шкала 1–8 (внизу)
  window.sc = [];
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.11;
    const box = new visual.Rect({win: win, name: 'sc_box' + i, units: 'height', width: 0.09, height: 0.09,
      pos: [x, -0.32], lineWidth: 2, lineColor: C('#555555'), fillColor: C('white'), opacity: 1, depth: -21});
    const num = window.mkText('sc_num' + i, [x, -0.32], 0.045);
    num.setText(String(i + 1));
    window.sc.push({box: box, num: num});
  }
  window.sc_lo = window.mkText('sc_lo', [-0.385, -0.405], 0.022, 0.22); window.sc_lo.setText('совсем не нравится');
  window.sc_hi = window.mkText('sc_hi', [0.385, -0.405], 0.022, 0.22);  window.sc_hi.setText('очень нравится');
  window.showScale = function (on, hi) {
    window.sc.forEach((o, i) => {
      const h = on && hi === i + 1;
      o.box.setLineColor(C(h ? '#1f5fbf' : '#555555'));
      o.box.setLineWidth(h ? 7 : 2);
      o.box.setFillColor(C(h ? '#dce8fb' : 'white'));
      o.box.setAutoDraw(on); o.num.setAutoDraw(on);
    });
    window.sc_lo.setAutoDraw(on); window.sc_hi.setAutoDraw(on);
  };
  
  // групповая оценка (вверху)
  window.grp_box = new visual.Rect({win: win, name: 'grp_box', units: 'height', width: 0.42, height: 0.13,
    pos: [0, 0.30], lineWidth: 2, lineColor: C('#555555'), fillColor: C('#f0f0f0'), opacity: 1, depth: -21});
  window.grp_txt = window.mkText('grp_txt', [0, 0.30], 0.05);
  
  // калибровка
  window.cal_msg = window.mkText('cal_msg', [0, 0], 0.033, 1.3);
  window.cal_dot = new visual.Polygon({win: win, name: 'cal_dot', units: 'height', edges: 48, radius: 0.02,
    pos: [0, 0], lineWidth: 2, lineColor: C('black'), fillColor: C('red'), opacity: 1, depth: -22, interpolate: true});
  window.cal_ctr = new visual.Polygon({win: win, name: 'cal_ctr', units: 'height', edges: 24, radius: 0.004,
    pos: [0, 0], lineWidth: 1, lineColor: C('black'), fillColor: C('black'), opacity: 1, depth: -23, interpolate: true});
  window.et_mouse = new core.Mouse({win: win});
  
  // ======== зоны интереса (AOI), единицы height ========
  window.AOI = {
    group: {x0: -0.31, x1: 0.31, y0: 0.135,  y1: 0.465},   // рамка группы + запас 0.10
    scale: {x0: -0.53, x1: 0.53, y0: -0.465, y1: -0.175}   // шкала + запас 0.10
  };
  window.inBox = (p, b) => p.x >= b.x0 && p.x <= b.x1 && p.y >= b.y0 && p.y <= b.y1;
  window.gazeMetrics = function (buf, t0, t1) {
    const m = {n: buf.length, cover: 0, dw_group: 0, dw_scale: 0, dw_top: 0, dw_bottom: 0, first_group: '', raw: ''};
    for (let i = 0; i < buf.length; i++) {
      const p = buf[i];
      const tn = (i + 1 < buf.length) ? buf[i + 1].t : t1;
      const dt = Math.max(0, Math.min(tn - p.t, 100));   // интервал до след. точки, не больше 100 мс
      m.cover += dt;
      if (window.inBox(p, window.AOI.group)) { m.dw_group += dt; if (m.first_group === '') m.first_group = Math.round(p.t - t0); }
      if (window.inBox(p, window.AOI.scale)) m.dw_scale += dt;
      if (p.y > 0) m.dw_top += dt; else m.dw_bottom += dt;
    }
    m.cover = (t1 > t0) ? Math.round(m.cover / (t1 - t0) * 100) / 100 : 0;
    ['dw_group', 'dw_scale', 'dw_top', 'dw_bottom'].forEach(k => { m[k] = Math.round(m[k]); });
    m.raw = buf.map(p => Math.round(p.t - t0) + ':' + p.x.toFixed(3) + ':' + p.y.toFixed(3)).join(';');
    return m;
  };
  
  // ======== функции калибровки / валидации ========
  window.showCam = function (on) {
    window.wgCall(() => webgazer.showVideoPreview(on));
    window.wgCall(() => webgazer.showFaceOverlay(on));
    window.wgCall(() => webgazer.showFaceFeedbackBox(on));
    const vc = document.getElementById('webgazerVideoContainer');
    if (vc) { vc.style.left = 'calc(50% - 160px)'; vc.style.top = '5%'; vc.style.zIndex = '1000'; }
  };
  window.calPoints = function () {
    const hw = Math.min(0.7, 0.8 * window.innerWidth / window.innerHeight / 2);
    const pts = [];
    [0.4, 0, -0.4].forEach(y => [-hw, 0, hw].forEach(x => pts.push([x, y])));
    return window.shuffle(pts);
  };
  window.VAL_PTS = [[0, 0], [-0.4, 0.3], [0.4, 0.3], [-0.4, -0.32], [0.4, -0.32]];
  
  window.startCalib = function (c) {
    window.showCam(false);
    const add = c.mid && c.attempt === 1;          // донастройка: дополняем модель, не стираем
    if (!add) window.wgCall(() => webgazer.clearData());
    c.nclicks = add ? window.N_CLICKS_MID : window.N_CLICKS_FULL;
    c.pts = window.calPoints(); c.i = 0; c.clicks = 0; c.prev = true; c.state = 'calib';
    window.cal_msg.setAutoDraw(false);
    window.cal_dot.setFillColor(C('red')); window.cal_dot.setOpacity(1);
    window.cal_dot.setPos(c.pts[0]); window.cal_ctr.setPos(c.pts[0]);
    window.cal_dot.setAutoDraw(true); window.cal_ctr.setAutoDraw(true);
  };
  window.calClick = function (c) {
    const pr = window.et_mouse.getPressed()[0] > 0;
    if (pr && !c.prev) {
      const p = window.et_mouse.getPos(), pt = c.pts[c.i];
      if (Math.hypot(p[0] - pt[0], p[1] - pt[1]) < 0.06) {
        const px = window.h2px(pt[0], pt[1]);
        window.wgCall(() => webgazer.recordScreenPosition(px[0], px[1], 'click'));
        c.clicks++;
        window.cal_dot.setOpacity(Math.max(0.25, 1 - 0.75 * c.clicks / c.nclicks));
        if (c.clicks >= c.nclicks) {
          c.i++; c.clicks = 0;
          if (c.i >= c.pts.length) {
            window.cal_dot.setAutoDraw(false); window.cal_ctr.setAutoDraw(false);
            c.state = 'val_intro';
            window.cal_msg.setPos([0, 0]);
            window.cal_msg.setText('Теперь проверим точность.\n\nНа экране по очереди появятся 5 синих точек. Просто смотрите на каждую точку, пока она не исчезнет. Щёлкать не нужно.\n\nНажмите ПРОБЕЛ.');
            window.cal_msg.setAutoDraw(true);
            psychoJS.eventManager.clearEvents();
          } else {
            window.cal_dot.setPos(c.pts[c.i]); window.cal_ctr.setPos(c.pts[c.i]); window.cal_dot.setOpacity(1);
          }
        }
      }
    }
    c.prev = pr;
  };
  window.startVal = function (c) {
    window.cal_msg.setAutoDraw(false);
    c.state = 'val'; c.vpts = window.shuffle(window.VAL_PTS); c.vi = 0; c.vres = [];
    window.cal_dot.setFillColor(C('#1f5fbf')); window.cal_dot.setOpacity(1);
    window.cal_dot.setPos(c.vpts[0]); window.cal_ctr.setPos(c.vpts[0]);
    window.cal_dot.setAutoDraw(true); window.cal_ctr.setAutoDraw(true);
    window.gz_buf = []; window.gz_on = true; c.tpt = performance.now();
  };
  window.valStep = function (c) {
    const now = performance.now();
    if (now - c.tpt < 2000) return;                 // точка висит 2 с, считаем 0.5–2 с
    const pt = c.vpts[c.vi];
    const ss = window.gz_buf.filter(p => p.t >= c.tpt + 500 && p.t <= c.tpt + 2000);
    const err = ss.length ? ss.reduce((a, p) => a + Math.hypot(p.x - pt[0], p.y - pt[1]), 0) / ss.length : null;
    const vacc = (Math.abs(pt[1]) > 0.1 && ss.length) ? ss.filter(p => Math.sign(p.y) === Math.sign(pt[1])).length / ss.length : null;
    c.vres.push({n: ss.length, err: err, vacc: vacc});
    c.vi++; window.gz_buf = [];
    if (c.vi >= c.vpts.length) {
      window.gz_on = false; window.cal_dot.setAutoDraw(false); window.cal_ctr.setAutoDraw(false);
      window.finishVal(c);
    } else {
      window.cal_dot.setPos(c.vpts[c.vi]); window.cal_ctr.setPos(c.vpts[c.vi]); c.tpt = now;
    }
  };
  window.finishVal = function (c) {
    const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN;
    const enough = c.vres.every(r => r.n >= 5);
    const err  = mean(c.vres.filter(r => r.err  !== null).map(r => r.err));
    const vacc = mean(c.vres.filter(r => r.vacc !== null).map(r => r.vacc));
    c.pass = enough && err <= window.VAL_MAX_ERR && vacc >= window.VAL_MIN_VACC;
    window.n_calib++;
    window.cur_val_err  = isNaN(err)  ? '' : Math.round(err * 1000) / 1000;
    window.cur_val_vacc = isNaN(vacc) ? '' : Math.round(vacc * 100) / 100;
    window.val_hist.push((c.mid ? 'mid' : 'init') + c.attempt + ':' + window.cur_val_err + '/' + window.cur_val_vacc + '/' + (c.pass ? 1 : 0));
    c.state = 'result';
    let msg;
    if (c.pass) {
      msg = 'Отлично, настройка завершена!\n\nНажмите ПРОБЕЛ, чтобы продолжить.';
      window.cal_msg.setPos([0, 0]);
    } else if (c.attempt < window.MAX_ATTEMPTS) {
      msg = 'Точность пока недостаточная — повторим настройку (попытка ' + (c.attempt + 1) + ' из ' + window.MAX_ATTEMPTS + ').\n\n' +
            'Проверьте: лицо в зелёной рамке на видео, свет падает спереди, голова неподвижна, смотрите прямо на точки.\n\nНажмите ПРОБЕЛ.';
      window.cal_msg.setPos([0, -0.22]);
      window.showCam(true);
    } else {
      msg = 'Спасибо! Продолжаем.\n\nНажмите ПРОБЕЛ.';
      window.cal_msg.setPos([0, 0]);
    }
    window.cal_msg.setText(msg); window.cal_msg.setAutoDraw(true);
    psychoJS.eventManager.clearEvents();
  };
  }
  // Initialize components for Routine "cam_setup"
  cam_setupClock = new util.Clock();
  cam_dummy = new visual.TextStim({
    win: psychoJS.window,
    name: 'cam_dummy',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "calib"
  calibClock = new util.Clock();
  cal_dummy = new visual.TextStim({
    win: psychoJS.window,
    name: 'cal_dummy',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "prac_instr"
  prac_instrClock = new util.Clock();
  text_instr = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instr',
    text: 'Вы будете оценивать футболки.\n\nСначала смотрите на крест в центре экрана, затем на футболку. После этого нажмите на клавиатуре цифру от 1 до 8: 1 — совсем не нравится, 8 — очень нравится. Правильных ответов нет.\n\nЗатем вы увидите свою оценку на шкале в рамке. Иногда в верхней части экрана появится оценка группы. На этом экране ничего нажимать не нужно, следующая проба начнётся автоматически.\n\nСначала будут 4 тренировочные пробы. Нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  prac_instr_keys = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "fix"
  fixClock = new util.Clock();
  fix_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_txt',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "shirt"
  shirtClock = new util.Clock();
  shirt_img = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shirt_img', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.55, 0.55],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  // Initialize components for Routine "rating"
  ratingClock = new util.Clock();
  rate_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'rate_prompt',
    text: 'Насколько вам нравится эта футболка?\n\nНажмите цифру от 1 до 8',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.12], draggable: false, height: 0.045,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  rate_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "feedback"
  feedbackClock = new util.Clock();
  fb_dummy = new visual.TextStim({
    win: psychoJS.window,
    name: 'fb_dummy',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "main_instr"
  main_instrClock = new util.Clock();
  main_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'main_instr_text',
    text: 'Тренировка окончена. Начинается основная часть. Нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  main_instr_keys = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "break_pause"
  break_pauseClock = new util.Clock();
  break_pause_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'break_pause_text',
    text: 'Перерыв. Можно отдохнуть 1–2 минуты. Когда будете готовы, нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  break_pause_keys = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "b2_instr"
  b2_instrClock = new util.Clock();
  b2_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'b2_instr_text',
    text: 'Сейчас вы ещё раз увидите те же футболки в новом порядке. Оцените каждую снова, от 1 до 8, так, как она нравится вам сейчас. Оценок группы в этой части не будет. Нажмите ПРОБЕЛ.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  b2_instr_keys = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "goodbye"
  goodbyeClock = new util.Clock();
  goodbye_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'goodbye_text',
    text: 'Спасибо за участие! Оценки группы в первой части были сгенерированы программой: это нужно, чтобы изучить, как чужое мнение влияет на оценки. Если есть вопросы, напишите исследователю.\n\nНажмите ПРОБЕЛ, чтобы сохранить результаты.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  goodbye_keys = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "save_data"
  save_dataClock = new util.Clock();
  save_txt = new visual.TextStim({
    win: psychoJS.window,
    name: 'save_txt',
    text: 'Сохраняем данные… Не закрывайте страницу.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeMaxDurationReached;
var _welcome_key_allKeys;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    welcome_key.keys = undefined;
    welcome_key.rt = undefined;
    _welcome_key_allKeys = [];
    {
    const ua = navigator.userAgent;
    const mobile = /Mobi|Android|iPhone|iPad|Tablet/i.test(ua);
    const safari = /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|YaBrowser|Firefox/i.test(ua);
    const cam = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    if (mobile || safari || !cam) {
      quitPsychoJS('Эксперимент работает только на компьютере с веб-камерой в браузере Google Chrome. Пожалуйста, откройте ссылку в Chrome.', false);
    }
    }
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(welcome_txt);
    welcomeComponents.push(welcome_key);
    
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_txt* updates
    if (t >= 0.0 && welcome_txt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_txt.tStart = t;  // (not accounting for frame time here)
      welcome_txt.frameNStart = frameN;  // exact frame index
      
      welcome_txt.setAutoDraw(true);
    }
    
    
    // if welcome_txt is active this frame...
    if (welcome_txt.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *welcome_key* updates
    if (t >= 0.0 && welcome_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_key.tStart = t;  // (not accounting for frame time here)
      welcome_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { welcome_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { welcome_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { welcome_key.clearEvents(); });
    }
    
    // if welcome_key is active this frame...
    if (welcome_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = welcome_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _welcome_key_allKeys = _welcome_key_allKeys.concat(theseKeys);
      if (_welcome_key_allKeys.length > 0) {
        welcome_key.keys = _welcome_key_allKeys[_welcome_key_allKeys.length - 1].name;  // just the last key pressed
        welcome_key.rt = _welcome_key_allKeys[_welcome_key_allKeys.length - 1].rt;
        welcome_key.duration = _welcome_key_allKeys[_welcome_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    for (const thisComponent of welcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(welcome_key.corr, level);
    }
    psychoJS.experiment.addData('welcome_key.keys', welcome_key.keys);
    if (typeof welcome_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('welcome_key.rt', welcome_key.rt);
        psychoJS.experiment.addData('welcome_key.duration', welcome_key.duration);
        routineTimer.reset();
        }
    
    welcome_key.stop();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var cam_setupMaxDurationReached;
var cam_setupMaxDuration;
var cam_setupComponents;
function cam_setupRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'cam_setup' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    cam_setupClock.reset();
    routineTimer.reset();
    cam_setupMaxDurationReached = false;
    // update component parameters for each repeat
    {
    window.cam = {state: 'loading', t0: performance.now(), err: '', shown: false, quit: false};
    window.cal_msg.setPos([0, -0.22]);
    window.cal_msg.setText('Загрузка модуля отслеживания взгляда…\nЭто может занять до минуты.');
    window.cal_msg.setAutoDraw(true);
    psychoJS.eventManager.clearEvents();
    }
    psychoJS.experiment.addData('cam_setup.started', globalClock.getTime());
    cam_setupMaxDuration = null
    // keep track of which components have finished
    cam_setupComponents = [];
    cam_setupComponents.push(cam_dummy);
    
    for (const thisComponent of cam_setupComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function cam_setupRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'cam_setup' ---
    // get current time
    t = cam_setupClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *cam_dummy* updates
    if (t >= 0.0 && cam_dummy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      cam_dummy.tStart = t;  // (not accounting for frame time here)
      cam_dummy.frameNStart = frameN;  // exact frame index
      
      cam_dummy.setAutoDraw(true);
    }
    
    
    // if cam_dummy is active this frame...
    if (cam_dummy.status === PsychoJS.Status.STARTED) {
    }
    
    {
    const c = window.cam;
    const el = (performance.now() - c.t0) / 1000;
    const sp = () => psychoJS.eventManager.getKeys({keyList: ['space']}).length > 0;
    
    if (c.state === 'loading') {
      if (window.et_error) { c.state = 'error'; c.err = window.et_error; }
      else if (window.et_loaded && typeof webgazer !== 'undefined') {
        c.state = 'starting';
        window.cal_msg.setText('Разрешите доступ к камере во всплывающем окне браузера (кнопка «Разрешить»).\n\nЗагрузка…');
        try {
          webgazer.params.faceMeshSolutionPath = window.FACEMESH_PATH;
          window.wgCall(() => webgazer.saveDataAcrossSessions(false));
          webgazer.setRegression('ridge').setGazeListener(window.onGaze);
          window.wgCall(() => webgazer.applyKalmanFilter(true));
          window.wgCall(() => webgazer.showPredictionPoints(false));
          webgazer.begin(() => { c.state = 'error'; c.err = 'нет доступа к камере'; })
            .then(() => {
              if (c.state === 'error') return;
              c.state = 'face'; c.tface = performance.now();
              window.wgCall(() => webgazer.removeMouseEventListeners());
              window.showCam(true);
            })
            .catch(e => { c.state = 'error'; c.err = 'нет доступа к камере (' + e + ')'; });
        } catch (e) { c.state = 'error'; c.err = String(e); }
      } else if (el > 90) { c.state = 'error'; c.err = 'превышено время загрузки'; }
    }
    else if (c.state === 'starting') {
      if (el > 150) { c.state = 'error'; c.err = 'камера не запустилась'; }
    }
    else if (c.state === 'face') {
      let face = null;
      try { const p = webgazer.getTracker().getPositions(); face = !!(p && p.length); } catch (e) { face = null; }
      const ready = (face === true) || (face === null && performance.now() - c.tface > 3000);
      window.cal_msg.setText((ready ? 'Лицо найдено ✓\n\n' : 'Лицо не найдено — сядьте прямо перед камерой.\n\n') +
        'Расположите лицо по центру видео так, чтобы рамка стала зелёной. Сядьте на расстоянии вытянутой руки от экрана. ' +
        'Свет должен падать на лицо спереди (не сидите спиной к окну).\n\n' +
        (ready ? 'Нажмите ПРОБЕЛ, чтобы продолжить.' : ''));
      if (ready && sp()) { continueRoutine = false; }
    }
    else if (c.state === 'error') {
      if (!c.shown) {
        c.shown = true;
        window.cal_msg.setPos([0, 0]);
        window.cal_msg.setText('К сожалению, не удалось запустить камеру: ' + c.err + '.\n\n' +
          'Откройте ссылку в Google Chrome на компьютере, разрешите доступ к камере и попробуйте снова.\n\nНажмите ПРОБЕЛ, чтобы выйти.');
        psychoJS.eventManager.clearEvents();
      }
      if (sp() && !c.quit) {
        c.quit = true;
        window.cal_msg.setAutoDraw(false);
        window.wgCall(() => webgazer.end());
        quitPsychoJS('Эксперимент прерван: камера недоступна.', false);
      }
    }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of cam_setupComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function cam_setupRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'cam_setup' ---
    for (const thisComponent of cam_setupComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('cam_setup.stopped', globalClock.getTime());
    {
    window.cal_msg.setAutoDraw(false);
    window.cal_msg.setPos([0, 0]);
    window.showCam(false);
    }
    // the Routine "cam_setup" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var calibMaxDurationReached;
var calibMaxDuration;
var calibComponents;
function calibRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'calib' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    calibClock.reset();
    routineTimer.reset();
    calibMaxDurationReached = false;
    // update component parameters for each repeat
    {
    window.cal_skip = (window.phase === 'block1') && !(window.b1_done === window.RECAL_AT && !window.recal_done);
    if (window.cal_skip) {
      continueRoutine = false;
    } else {
      const mid = (window.phase === 'block1');
      window.cal = {state: 'intro', attempt: 1, mid: mid, prev: true, pass: false};
      window.cal_msg.setPos([0, 0]);
      window.cal_msg.setText(mid
        ? 'Половина пройдена! Сейчас короткая донастройка камеры.\n\nСядьте так же, как в начале. Смотрите на красную точку и щёлкайте по ней мышкой, пока она не переместится.\n\nНажмите ПРОБЕЛ, чтобы начать.'
        : 'Настройка отслеживания взгляда.\n\nНа экране по очереди будут появляться красные точки. Смотрите прямо на точку и щёлкайте по ней мышкой (5 раз), пока она не переместится. Старайтесь не двигать головой.\n\nНажмите ПРОБЕЛ, чтобы начать.');
      window.cal_msg.setAutoDraw(true);
      psychoJS.eventManager.clearEvents();
    }
    }
    psychoJS.experiment.addData('calib.started', globalClock.getTime());
    calibMaxDuration = null
    // keep track of which components have finished
    calibComponents = [];
    calibComponents.push(cal_dummy);
    
    for (const thisComponent of calibComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function calibRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'calib' ---
    // get current time
    t = calibClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *cal_dummy* updates
    if (t >= 0.0 && cal_dummy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      cal_dummy.tStart = t;  // (not accounting for frame time here)
      cal_dummy.frameNStart = frameN;  // exact frame index
      
      cal_dummy.setAutoDraw(true);
    }
    
    
    // if cal_dummy is active this frame...
    if (cal_dummy.status === PsychoJS.Status.STARTED) {
    }
    
    {
    if (!window.cal_skip) {
      const c = window.cal;
      const sp = () => psychoJS.eventManager.getKeys({keyList: ['space']}).length > 0;
      if (c.state === 'intro')          { if (sp()) window.startCalib(c); }
      else if (c.state === 'calib')     { window.calClick(c); }
      else if (c.state === 'val_intro') { if (sp()) window.startVal(c); }
      else if (c.state === 'val')       { window.valStep(c); }
      else if (c.state === 'result') {
        if (sp()) {
          if (c.pass || c.attempt >= window.MAX_ATTEMPTS) {
            if (c.mid) { window.mid_pass = c.pass ? 1 : 0; window.recal_done = true; }
            else       { window.init_pass = c.pass ? 1 : 0; }
            continueRoutine = false;
          } else {
            c.attempt++;
            window.startCalib(c);
          }
        }
      }
    }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of calibComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function calibRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'calib' ---
    for (const thisComponent of calibComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('calib.stopped', globalClock.getTime());
    {
    if (!window.cal_skip) {
      window.cal_msg.setAutoDraw(false); window.cal_dot.setAutoDraw(false); window.cal_ctr.setAutoDraw(false);
      window.gz_on = false;
      window.showCam(false);
      psychoJS.experiment.addData('calib_phase', window.cal.mid ? 'mid' : 'init');
      psychoJS.experiment.addData('calib_attempts', window.cal.attempt);
      psychoJS.experiment.addData('calib_pass', window.cal.pass ? 1 : 0);
      psychoJS.experiment.addData('calib_err', window.cur_val_err);
      psychoJS.experiment.addData('calib_vacc', window.cur_val_vacc);
    }
    }
    // the Routine "calib" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var prac_instrMaxDurationReached;
var _prac_instr_keys_allKeys;
var prac_instrMaxDuration;
var prac_instrComponents;
function prac_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'prac_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    prac_instrClock.reset();
    routineTimer.reset();
    prac_instrMaxDurationReached = false;
    // update component parameters for each repeat
    prac_instr_keys.keys = undefined;
    prac_instr_keys.rt = undefined;
    _prac_instr_keys_allKeys = [];
    window.phase = 'practice';
    psychoJS.experiment.addData('prac_instr.started', globalClock.getTime());
    prac_instrMaxDuration = null
    // keep track of which components have finished
    prac_instrComponents = [];
    prac_instrComponents.push(text_instr);
    prac_instrComponents.push(prac_instr_keys);
    
    for (const thisComponent of prac_instrComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function prac_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'prac_instr' ---
    // get current time
    t = prac_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_instr* updates
    if (t >= 0.0 && text_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_instr.tStart = t;  // (not accounting for frame time here)
      text_instr.frameNStart = frameN;  // exact frame index
      
      text_instr.setAutoDraw(true);
    }
    
    
    // if text_instr is active this frame...
    if (text_instr.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *prac_instr_keys* updates
    if (t >= 0.0 && prac_instr_keys.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      prac_instr_keys.tStart = t;  // (not accounting for frame time here)
      prac_instr_keys.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { prac_instr_keys.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { prac_instr_keys.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { prac_instr_keys.clearEvents(); });
    }
    
    // if prac_instr_keys is active this frame...
    if (prac_instr_keys.status === PsychoJS.Status.STARTED) {
      let theseKeys = prac_instr_keys.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _prac_instr_keys_allKeys = _prac_instr_keys_allKeys.concat(theseKeys);
      if (_prac_instr_keys_allKeys.length > 0) {
        prac_instr_keys.keys = _prac_instr_keys_allKeys[_prac_instr_keys_allKeys.length - 1].name;  // just the last key pressed
        prac_instr_keys.rt = _prac_instr_keys_allKeys[_prac_instr_keys_allKeys.length - 1].rt;
        prac_instr_keys.duration = _prac_instr_keys_allKeys[_prac_instr_keys_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of prac_instrComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function prac_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'prac_instr' ---
    for (const thisComponent of prac_instrComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('prac_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(prac_instr_keys.corr, level);
    }
    psychoJS.experiment.addData('prac_instr_keys.keys', prac_instr_keys.keys);
    if (typeof prac_instr_keys.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('prac_instr_keys.rt', prac_instr_keys.rt);
        psychoJS.experiment.addData('prac_instr_keys.duration', prac_instr_keys.duration);
        routineTimer.reset();
        }
    
    prac_instr_keys.stop();
    // the Routine "prac_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var prac_loop;
function prac_loopLoopBegin(prac_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    prac_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'conditions/practice.xlsx',
      seed: undefined, name: 'prac_loop'
    });
    psychoJS.experiment.addLoop(prac_loop); // add the loop to the experiment
    currentLoop = prac_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisPrac_loop of prac_loop) {
      snapshot = prac_loop.getSnapshot();
      prac_loopLoopScheduler.add(importConditions(snapshot));
      prac_loopLoopScheduler.add(fixRoutineBegin(snapshot));
      prac_loopLoopScheduler.add(fixRoutineEachFrame());
      prac_loopLoopScheduler.add(fixRoutineEnd(snapshot));
      prac_loopLoopScheduler.add(shirtRoutineBegin(snapshot));
      prac_loopLoopScheduler.add(shirtRoutineEachFrame());
      prac_loopLoopScheduler.add(shirtRoutineEnd(snapshot));
      prac_loopLoopScheduler.add(ratingRoutineBegin(snapshot));
      prac_loopLoopScheduler.add(ratingRoutineEachFrame());
      prac_loopLoopScheduler.add(ratingRoutineEnd(snapshot));
      prac_loopLoopScheduler.add(feedbackRoutineBegin(snapshot));
      prac_loopLoopScheduler.add(feedbackRoutineEachFrame());
      prac_loopLoopScheduler.add(feedbackRoutineEnd(snapshot));
      prac_loopLoopScheduler.add(prac_loopLoopEndIteration(prac_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function prac_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(prac_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function prac_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var block1;
function block1LoopBegin(block1LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    block1 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'conditions/shirts.xlsx',
      seed: undefined, name: 'block1'
    });
    psychoJS.experiment.addLoop(block1); // add the loop to the experiment
    currentLoop = block1;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisBlock1 of block1) {
      snapshot = block1.getSnapshot();
      block1LoopScheduler.add(importConditions(snapshot));
      block1LoopScheduler.add(calibRoutineBegin(snapshot));
      block1LoopScheduler.add(calibRoutineEachFrame());
      block1LoopScheduler.add(calibRoutineEnd(snapshot));
      block1LoopScheduler.add(fixRoutineBegin(snapshot));
      block1LoopScheduler.add(fixRoutineEachFrame());
      block1LoopScheduler.add(fixRoutineEnd(snapshot));
      block1LoopScheduler.add(shirtRoutineBegin(snapshot));
      block1LoopScheduler.add(shirtRoutineEachFrame());
      block1LoopScheduler.add(shirtRoutineEnd(snapshot));
      block1LoopScheduler.add(ratingRoutineBegin(snapshot));
      block1LoopScheduler.add(ratingRoutineEachFrame());
      block1LoopScheduler.add(ratingRoutineEnd(snapshot));
      block1LoopScheduler.add(feedbackRoutineBegin(snapshot));
      block1LoopScheduler.add(feedbackRoutineEachFrame());
      block1LoopScheduler.add(feedbackRoutineEnd(snapshot));
      block1LoopScheduler.add(block1LoopEndIteration(block1LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function block1LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(block1);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function block1LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var block2;
function block2LoopBegin(block2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    block2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'conditions/shirts.xlsx',
      seed: undefined, name: 'block2'
    });
    psychoJS.experiment.addLoop(block2); // add the loop to the experiment
    currentLoop = block2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisBlock2 of block2) {
      snapshot = block2.getSnapshot();
      block2LoopScheduler.add(importConditions(snapshot));
      block2LoopScheduler.add(fixRoutineBegin(snapshot));
      block2LoopScheduler.add(fixRoutineEachFrame());
      block2LoopScheduler.add(fixRoutineEnd(snapshot));
      block2LoopScheduler.add(shirtRoutineBegin(snapshot));
      block2LoopScheduler.add(shirtRoutineEachFrame());
      block2LoopScheduler.add(shirtRoutineEnd(snapshot));
      block2LoopScheduler.add(ratingRoutineBegin(snapshot));
      block2LoopScheduler.add(ratingRoutineEachFrame());
      block2LoopScheduler.add(ratingRoutineEnd(snapshot));
      block2LoopScheduler.add(block2LoopEndIteration(block2LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function block2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(block2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function block2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var fixMaxDurationReached;
var fixMaxDuration;
var fixComponents;
function fixRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fixClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    fixMaxDurationReached = false;
    // update component parameters for each repeat
    window.fix_dur = 0.5 + Math.random() * 0.5;
    psychoJS.experiment.addData('fix.started', globalClock.getTime());
    fixMaxDuration = null
    // keep track of which components have finished
    fixComponents = [];
    fixComponents.push(fix_txt);
    
    for (const thisComponent of fixComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function fixRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix' ---
    // get current time
    t = fixClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix_txt* updates
    if (t >= 0.0 && fix_txt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_txt.tStart = t;  // (not accounting for frame time here)
      fix_txt.frameNStart = frameN;  // exact frame index
      
      fix_txt.setAutoDraw(true);
    }
    
    
    // if fix_txt is active this frame...
    if (fix_txt.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix_txt.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix_txt.tStop = t;  // not accounting for scr refresh
      fix_txt.frameNStop = frameN;  // exact frame index
      // update status
      fix_txt.status = PsychoJS.Status.FINISHED;
      fix_txt.setAutoDraw(false);
    }
    
    if (t >= window.fix_dur) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of fixComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fixRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix' ---
    for (const thisComponent of fixComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('fix.stopped', globalClock.getTime());
    psychoJS.experiment.addData('fix_dur', Math.round(window.fix_dur * 1000));
    if (routineForceEnded) {
        routineTimer.reset();} else if (fixMaxDurationReached) {
        fixClock.add(fixMaxDuration);
    } else {
        fixClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var shirtMaxDurationReached;
var shirtMaxDuration;
var shirtComponents;
function shirtRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'shirt' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    shirtClock.reset();
    routineTimer.reset();
    shirtMaxDurationReached = false;
    // update component parameters for each repeat
    shirt_img.setImage(shirt_file);
    window.shirt_dur = 3 + Math.random();
    psychoJS.experiment.addData('shirt.started', globalClock.getTime());
    shirtMaxDuration = null
    // keep track of which components have finished
    shirtComponents = [];
    shirtComponents.push(shirt_img);
    
    for (const thisComponent of shirtComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function shirtRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'shirt' ---
    // get current time
    t = shirtClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *shirt_img* updates
    if (t >= 0.0 && shirt_img.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shirt_img.tStart = t;  // (not accounting for frame time here)
      shirt_img.frameNStart = frameN;  // exact frame index
      
      shirt_img.setAutoDraw(true);
    }
    
    
    // if shirt_img is active this frame...
    if (shirt_img.status === PsychoJS.Status.STARTED) {
    }
    
    if (t >= window.shirt_dur) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of shirtComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function shirtRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'shirt' ---
    for (const thisComponent of shirtComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('shirt.stopped', globalClock.getTime());
    psychoJS.experiment.addData('shirt_dur', Math.round(window.shirt_dur * 1000));
    // the Routine "shirt" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var ratingMaxDurationReached;
var _rate_key_allKeys;
var ratingMaxDuration;
var ratingComponents;
function ratingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'rating' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ratingClock.reset();
    routineTimer.reset();
    ratingMaxDurationReached = false;
    // update component parameters for each repeat
    rate_key.keys = undefined;
    rate_key.rt = undefined;
    _rate_key_allKeys = [];
    window.showScale(true, 0);
    psychoJS.experiment.addData('rating.started', globalClock.getTime());
    ratingMaxDuration = null
    // keep track of which components have finished
    ratingComponents = [];
    ratingComponents.push(rate_prompt);
    ratingComponents.push(rate_key);
    
    for (const thisComponent of ratingComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function ratingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'rating' ---
    // get current time
    t = ratingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *rate_prompt* updates
    if (t >= 0.0 && rate_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rate_prompt.tStart = t;  // (not accounting for frame time here)
      rate_prompt.frameNStart = frameN;  // exact frame index
      
      rate_prompt.setAutoDraw(true);
    }
    
    
    // if rate_prompt is active this frame...
    if (rate_prompt.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *rate_key* updates
    if (t >= 0.0 && rate_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rate_key.tStart = t;  // (not accounting for frame time here)
      rate_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { rate_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { rate_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { rate_key.clearEvents(); });
    }
    
    // if rate_key is active this frame...
    if (rate_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = rate_key.getKeys({
        keyList: typeof ['1','2','3','4','5','6','7','8'] === 'string' ? [['1','2','3','4','5','6','7','8']] : ['1','2','3','4','5','6','7','8'], 
        waitRelease: false
      });
      _rate_key_allKeys = _rate_key_allKeys.concat(theseKeys);
      if (_rate_key_allKeys.length > 0) {
        rate_key.keys = _rate_key_allKeys[_rate_key_allKeys.length - 1].name;  // just the last key pressed
        rate_key.rt = _rate_key_allKeys[_rate_key_allKeys.length - 1].rt;
        rate_key.duration = _rate_key_allKeys[_rate_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of ratingComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ratingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'rating' ---
    for (const thisComponent of ratingComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('rating.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(rate_key.corr, level);
    }
    psychoJS.experiment.addData('rate_key.keys', rate_key.keys);
    if (typeof rate_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('rate_key.rt', rate_key.rt);
        psychoJS.experiment.addData('rate_key.duration', rate_key.duration);
        routineTimer.reset();
        }
    
    rate_key.stop();
    {
    window.showScale(false, 0);
    const r = parseInt(rate_key.keys);
    window.cur_r = r;
    psychoJS.experiment.addData('phase', window.phase);
    psychoJS.experiment.addData('shirt', shirt_id);
    if (window.phase === 'block2') {
      psychoJS.experiment.addData('R2', r);
      const info = window.tinfo[shirt_id] || {};
      Object.keys(info).forEach(k => psychoJS.experiment.addData(k, info[k]));
      if (info.R1 !== undefined) {
        psychoJS.experiment.addData('change', r - info.R1);
        if (info.cond === 'conflict') psychoJS.experiment.addData('shift', Math.sign(info.G - info.R1) * (r - info.R1));
      }
    } else {
      psychoJS.experiment.addData('R1', r);
    }
    }
    // the Routine "rating" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var feedbackMaxDurationReached;
var feedbackMaxDuration;
var feedbackComponents;
function feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'feedback' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    feedbackClock.reset();
    routineTimer.reset();
    feedbackMaxDurationReached = false;
    // update component parameters for each repeat
    {
    window.fb_dur = 2.5 + Math.random() * 0.5;
    const r1 = window.cur_r;
    const cond = (window.phase === 'practice') ? prac_cond : window.cond_seq[window.b1_done];
    let G = '', dir = '', diff = '', forced = 0;
    if (cond === 'conflict') {
      const upOK = r1 <= 6, downOK = r1 >= 3, q = window.q;
      if (upOK && downOK) dir = (q.up > q.down) ? 'up' : (q.down > q.up) ? 'down' : (Math.random() < 0.5 ? 'up' : 'down');
      else dir = upOK ? 'up' : 'down';
      if (window.phase === 'block1') { if (q[dir] <= 0) forced = 1; q[dir]--; }
      const maxd = (dir === 'up') ? 8 - r1 : r1 - 1;
      diff = Math.min(maxd, Math.random() < 0.5 ? 2 : 3);
      G = (dir === 'up') ? r1 + diff : r1 - diff;
    } else if (cond === 'match') {
      G = r1;
    }
    window.cur = {cond: cond, G: G, dir: dir, diff: diff, forced: forced};
    window.showScale(true, r1);
    if (G !== '') {
      window.grp_txt.setText('Оценка группы: ' + G);
      window.grp_box.setAutoDraw(true); window.grp_txt.setAutoDraw(true);
    }
    window.gz_buf = []; window.gz_null = 0; window.gz_t0 = performance.now(); window.gz_on = true;
    }
    psychoJS.experiment.addData('feedback.started', globalClock.getTime());
    feedbackMaxDuration = null
    // keep track of which components have finished
    feedbackComponents = [];
    feedbackComponents.push(fb_dummy);
    
    for (const thisComponent of feedbackComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function feedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'feedback' ---
    // get current time
    t = feedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fb_dummy* updates
    if (t >= 0.0 && fb_dummy.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fb_dummy.tStart = t;  // (not accounting for frame time here)
      fb_dummy.frameNStart = frameN;  // exact frame index
      
      fb_dummy.setAutoDraw(true);
    }
    
    
    // if fb_dummy is active this frame...
    if (fb_dummy.status === PsychoJS.Status.STARTED) {
    }
    
    if (t >= window.fb_dur) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of feedbackComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'feedback' ---
    for (const thisComponent of feedbackComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('feedback.stopped', globalClock.getTime());
    {
    const t1 = performance.now();
    window.gz_on = false;
    window.showScale(false, 0);
    window.grp_box.setAutoDraw(false); window.grp_txt.setAutoDraw(false);
    const m = window.gazeMetrics(window.gz_buf, window.gz_t0, t1);
    const cu = window.cur;
    const info = {
      R1: window.cur_r, cond: cu.cond, G: cu.G, dir: cu.dir, diff: cu.diff, quota_forced: cu.forced,
      fb_ms: Math.round(t1 - window.gz_t0),
      gz_n: m.n, gz_null: window.gz_null, gz_cover: m.cover, et_ok: (m.cover >= 0.5 ? 1 : 0),
      dw_group: m.dw_group, dw_scale: m.dw_scale, dw_top: m.dw_top, dw_bottom: m.dw_bottom,
      group_look: (m.dw_group >= 100 ? 1 : 0), first_group_ms: m.first_group,
      val_err: window.cur_val_err, val_vacc: window.cur_val_vacc,
      b1_pos: (window.phase === 'block1') ? window.b1_done + 1 : ''
    };
    Object.keys(info).forEach(k => psychoJS.experiment.addData(k, info[k]));
    psychoJS.experiment.addData('gaze_raw', m.raw);
    if (window.phase === 'block1') {
      window.tinfo[shirt_id] = info;
      window.b1_done++;
    }
    }
    // the Routine "feedback" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var main_instrMaxDurationReached;
var _main_instr_keys_allKeys;
var main_instrMaxDuration;
var main_instrComponents;
function main_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'main_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    main_instrClock.reset();
    routineTimer.reset();
    main_instrMaxDurationReached = false;
    // update component parameters for each repeat
    main_instr_keys.keys = undefined;
    main_instr_keys.rt = undefined;
    _main_instr_keys_allKeys = [];
    window.phase = 'block1';
    psychoJS.experiment.addData('main_instr.started', globalClock.getTime());
    main_instrMaxDuration = null
    // keep track of which components have finished
    main_instrComponents = [];
    main_instrComponents.push(main_instr_text);
    main_instrComponents.push(main_instr_keys);
    
    for (const thisComponent of main_instrComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function main_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'main_instr' ---
    // get current time
    t = main_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *main_instr_text* updates
    if (t >= 0.0 && main_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      main_instr_text.tStart = t;  // (not accounting for frame time here)
      main_instr_text.frameNStart = frameN;  // exact frame index
      
      main_instr_text.setAutoDraw(true);
    }
    
    
    // if main_instr_text is active this frame...
    if (main_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *main_instr_keys* updates
    if (t >= 0.0 && main_instr_keys.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      main_instr_keys.tStart = t;  // (not accounting for frame time here)
      main_instr_keys.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { main_instr_keys.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { main_instr_keys.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { main_instr_keys.clearEvents(); });
    }
    
    // if main_instr_keys is active this frame...
    if (main_instr_keys.status === PsychoJS.Status.STARTED) {
      let theseKeys = main_instr_keys.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _main_instr_keys_allKeys = _main_instr_keys_allKeys.concat(theseKeys);
      if (_main_instr_keys_allKeys.length > 0) {
        main_instr_keys.keys = _main_instr_keys_allKeys[_main_instr_keys_allKeys.length - 1].name;  // just the last key pressed
        main_instr_keys.rt = _main_instr_keys_allKeys[_main_instr_keys_allKeys.length - 1].rt;
        main_instr_keys.duration = _main_instr_keys_allKeys[_main_instr_keys_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of main_instrComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function main_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'main_instr' ---
    for (const thisComponent of main_instrComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('main_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(main_instr_keys.corr, level);
    }
    psychoJS.experiment.addData('main_instr_keys.keys', main_instr_keys.keys);
    if (typeof main_instr_keys.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('main_instr_keys.rt', main_instr_keys.rt);
        psychoJS.experiment.addData('main_instr_keys.duration', main_instr_keys.duration);
        routineTimer.reset();
        }
    
    main_instr_keys.stop();
    // the Routine "main_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var break_pauseMaxDurationReached;
var _break_pause_keys_allKeys;
var break_pauseMaxDuration;
var break_pauseComponents;
function break_pauseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'break_pause' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    break_pauseClock.reset();
    routineTimer.reset();
    break_pauseMaxDurationReached = false;
    // update component parameters for each repeat
    break_pause_keys.keys = undefined;
    break_pause_keys.rt = undefined;
    _break_pause_keys_allKeys = [];
    window.phase = 'break';
    window.wgCall(() => webgazer.end());
    psychoJS.experiment.addData('break_pause.started', globalClock.getTime());
    break_pauseMaxDuration = null
    // keep track of which components have finished
    break_pauseComponents = [];
    break_pauseComponents.push(break_pause_text);
    break_pauseComponents.push(break_pause_keys);
    
    for (const thisComponent of break_pauseComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function break_pauseRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'break_pause' ---
    // get current time
    t = break_pauseClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *break_pause_text* updates
    if (t >= 0.0 && break_pause_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      break_pause_text.tStart = t;  // (not accounting for frame time here)
      break_pause_text.frameNStart = frameN;  // exact frame index
      
      break_pause_text.setAutoDraw(true);
    }
    
    
    // if break_pause_text is active this frame...
    if (break_pause_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *break_pause_keys* updates
    if (t >= 0.0 && break_pause_keys.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      break_pause_keys.tStart = t;  // (not accounting for frame time here)
      break_pause_keys.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { break_pause_keys.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { break_pause_keys.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { break_pause_keys.clearEvents(); });
    }
    
    // if break_pause_keys is active this frame...
    if (break_pause_keys.status === PsychoJS.Status.STARTED) {
      let theseKeys = break_pause_keys.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _break_pause_keys_allKeys = _break_pause_keys_allKeys.concat(theseKeys);
      if (_break_pause_keys_allKeys.length > 0) {
        break_pause_keys.keys = _break_pause_keys_allKeys[_break_pause_keys_allKeys.length - 1].name;  // just the last key pressed
        break_pause_keys.rt = _break_pause_keys_allKeys[_break_pause_keys_allKeys.length - 1].rt;
        break_pause_keys.duration = _break_pause_keys_allKeys[_break_pause_keys_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of break_pauseComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function break_pauseRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'break_pause' ---
    for (const thisComponent of break_pauseComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('break_pause.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(break_pause_keys.corr, level);
    }
    psychoJS.experiment.addData('break_pause_keys.keys', break_pause_keys.keys);
    if (typeof break_pause_keys.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('break_pause_keys.rt', break_pause_keys.rt);
        psychoJS.experiment.addData('break_pause_keys.duration', break_pause_keys.duration);
        routineTimer.reset();
        }
    
    break_pause_keys.stop();
    // the Routine "break_pause" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var b2_instrMaxDurationReached;
var _b2_instr_keys_allKeys;
var b2_instrMaxDuration;
var b2_instrComponents;
function b2_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'b2_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    b2_instrClock.reset();
    routineTimer.reset();
    b2_instrMaxDurationReached = false;
    // update component parameters for each repeat
    b2_instr_keys.keys = undefined;
    b2_instr_keys.rt = undefined;
    _b2_instr_keys_allKeys = [];
    window.phase = 'block2';
    psychoJS.experiment.addData('b2_instr.started', globalClock.getTime());
    b2_instrMaxDuration = null
    // keep track of which components have finished
    b2_instrComponents = [];
    b2_instrComponents.push(b2_instr_text);
    b2_instrComponents.push(b2_instr_keys);
    
    for (const thisComponent of b2_instrComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function b2_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'b2_instr' ---
    // get current time
    t = b2_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *b2_instr_text* updates
    if (t >= 0.0 && b2_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      b2_instr_text.tStart = t;  // (not accounting for frame time here)
      b2_instr_text.frameNStart = frameN;  // exact frame index
      
      b2_instr_text.setAutoDraw(true);
    }
    
    
    // if b2_instr_text is active this frame...
    if (b2_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *b2_instr_keys* updates
    if (t >= 0.0 && b2_instr_keys.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      b2_instr_keys.tStart = t;  // (not accounting for frame time here)
      b2_instr_keys.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { b2_instr_keys.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { b2_instr_keys.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { b2_instr_keys.clearEvents(); });
    }
    
    // if b2_instr_keys is active this frame...
    if (b2_instr_keys.status === PsychoJS.Status.STARTED) {
      let theseKeys = b2_instr_keys.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _b2_instr_keys_allKeys = _b2_instr_keys_allKeys.concat(theseKeys);
      if (_b2_instr_keys_allKeys.length > 0) {
        b2_instr_keys.keys = _b2_instr_keys_allKeys[_b2_instr_keys_allKeys.length - 1].name;  // just the last key pressed
        b2_instr_keys.rt = _b2_instr_keys_allKeys[_b2_instr_keys_allKeys.length - 1].rt;
        b2_instr_keys.duration = _b2_instr_keys_allKeys[_b2_instr_keys_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of b2_instrComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function b2_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'b2_instr' ---
    for (const thisComponent of b2_instrComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('b2_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(b2_instr_keys.corr, level);
    }
    psychoJS.experiment.addData('b2_instr_keys.keys', b2_instr_keys.keys);
    if (typeof b2_instr_keys.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('b2_instr_keys.rt', b2_instr_keys.rt);
        psychoJS.experiment.addData('b2_instr_keys.duration', b2_instr_keys.duration);
        routineTimer.reset();
        }
    
    b2_instr_keys.stop();
    // the Routine "b2_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var goodbyeMaxDurationReached;
var _goodbye_keys_allKeys;
var goodbyeMaxDuration;
var goodbyeComponents;
function goodbyeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'goodbye' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    goodbyeClock.reset();
    routineTimer.reset();
    goodbyeMaxDurationReached = false;
    // update component parameters for each repeat
    goodbye_keys.keys = undefined;
    goodbye_keys.rt = undefined;
    _goodbye_keys_allKeys = [];
    psychoJS.experiment.addData('goodbye.started', globalClock.getTime());
    goodbyeMaxDuration = null
    // keep track of which components have finished
    goodbyeComponents = [];
    goodbyeComponents.push(goodbye_text);
    goodbyeComponents.push(goodbye_keys);
    
    for (const thisComponent of goodbyeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function goodbyeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'goodbye' ---
    // get current time
    t = goodbyeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *goodbye_text* updates
    if (t >= 0.0 && goodbye_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      goodbye_text.tStart = t;  // (not accounting for frame time here)
      goodbye_text.frameNStart = frameN;  // exact frame index
      
      goodbye_text.setAutoDraw(true);
    }
    
    
    // if goodbye_text is active this frame...
    if (goodbye_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *goodbye_keys* updates
    if (t >= 0.0 && goodbye_keys.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      goodbye_keys.tStart = t;  // (not accounting for frame time here)
      goodbye_keys.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { goodbye_keys.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { goodbye_keys.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { goodbye_keys.clearEvents(); });
    }
    
    // if goodbye_keys is active this frame...
    if (goodbye_keys.status === PsychoJS.Status.STARTED) {
      let theseKeys = goodbye_keys.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _goodbye_keys_allKeys = _goodbye_keys_allKeys.concat(theseKeys);
      if (_goodbye_keys_allKeys.length > 0) {
        goodbye_keys.keys = _goodbye_keys_allKeys[_goodbye_keys_allKeys.length - 1].name;  // just the last key pressed
        goodbye_keys.rt = _goodbye_keys_allKeys[_goodbye_keys_allKeys.length - 1].rt;
        goodbye_keys.duration = _goodbye_keys_allKeys[_goodbye_keys_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of goodbyeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function goodbyeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'goodbye' ---
    for (const thisComponent of goodbyeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('goodbye.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(goodbye_keys.corr, level);
    }
    psychoJS.experiment.addData('goodbye_keys.keys', goodbye_keys.keys);
    if (typeof goodbye_keys.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('goodbye_keys.rt', goodbye_keys.rt);
        psychoJS.experiment.addData('goodbye_keys.duration', goodbye_keys.duration);
        routineTimer.reset();
        }
    
    goodbye_keys.stop();
    // the Routine "goodbye" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var save_dataMaxDurationReached;
var save_dataMaxDuration;
var save_dataComponents;
function save_dataRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'save_data' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    save_dataClock.reset();
    routineTimer.reset();
    save_dataMaxDurationReached = false;
    // update component parameters for each repeat
    {
    window.wgCall(() => webgazer.end());
    psychoJS._saveResults = 0;
    const rows = psychoJS.experiment._trialsData;
    const sess = {
      et_init_pass: window.init_pass, et_mid_pass: window.mid_pass, n_calib: window.n_calib,
      val_hist: window.val_hist.join('|'), n_hidden: window.n_hidden, n_fs_exit: window.n_fs_exit,
      scr_w: window.innerWidth, scr_h: window.innerHeight, ua: navigator.userAgent
    };
    rows.forEach(r => Object.assign(r, sess));
    const keys = [...new Set(rows.flatMap(r => Object.keys(r)))];
    const esc = v => { if (v === undefined || v === null) return ''; const s = String(v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const csv = [keys.map(esc).join(',')].concat(rows.map(r => keys.map(k => esc(r[k])).join(','))).join('\n');
    const filename = 'conformity_' + expInfo['participant'] + '_' + psychoJS.experiment._datetime + '.csv';
    fetch('https://pipe.jspsych.org/api/data/', {
      method: 'POST', headers: {'Content-Type': 'application/json', Accept: '*/*'},
      body: JSON.stringify({experimentID: window.DATAPIPE_ID, filename: filename, data: csv})
    })
      .then(r => r.json())
      .then(d => { console.log(d); quitPsychoJS('Спасибо! Данные сохранены. Окно можно закрыть.', true); })
      .catch(e => { console.error(e); quitPsychoJS('Не удалось сохранить данные. Пожалуйста, сообщите исследователю.', false); });
    }
    psychoJS.experiment.addData('save_data.started', globalClock.getTime());
    save_dataMaxDuration = null
    // keep track of which components have finished
    save_dataComponents = [];
    save_dataComponents.push(save_txt);
    
    for (const thisComponent of save_dataComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function save_dataRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'save_data' ---
    // get current time
    t = save_dataClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *save_txt* updates
    if (t >= 0.0 && save_txt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      save_txt.tStart = t;  // (not accounting for frame time here)
      save_txt.frameNStart = frameN;  // exact frame index
      
      save_txt.setAutoDraw(true);
    }
    
    
    // if save_txt is active this frame...
    if (save_txt.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of save_dataComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function save_dataRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'save_data' ---
    for (const thisComponent of save_dataComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('save_data.stopped', globalClock.getTime());
    // the Routine "save_data" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
