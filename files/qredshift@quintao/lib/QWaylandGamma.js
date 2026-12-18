const Gio = imports.gi.Gio;
const GLib = imports.gi.GLib;

const DEST = "org.Cinnamon";
const PATH = "/org/cinnamon/Muffin/DisplayConfig";
const IFACE = "org.cinnamon.Muffin.DisplayConfig";

// 1000K .. 12000K (100K step), from qredshift core/qramps.c
const GAMMAS_RGB = [
  [1.00000000, 0.18172716, 0.00000000],
  [1.00000000, 0.25503671, 0.00000000],
  [1.00000000, 0.30942099, 0.00000000],
  [1.00000000, 0.35357379, 0.00000000],
  [1.00000000, 0.39091524, 0.00000000],
  [1.00000000, 0.42322816, 0.00000000],
  [1.00000000, 0.45159884, 0.00000000],
  [1.00000000, 0.47675916, 0.00000000],
  [1.00000000, 0.49923747, 0.00000000],
  [1.00000000, 0.51943421, 0.00000000],
  [1.00000000, 0.54360078, 0.08679949],
  [1.00000000, 0.56618736, 0.14065513],
  [1.00000000, 0.58734976, 0.18362641],
  [1.00000000, 0.60724493, 0.22137978],
  [1.00000000, 0.62600248, 0.25591950],
  [1.00000000, 0.64373109, 0.28819679],
  [1.00000000, 0.66052319, 0.31873863],
  [1.00000000, 0.67645822, 0.34786758],
  [1.00000000, 0.69160518, 0.37579588],
  [1.00000000, 0.70602449, 0.40267128],
  [1.00000000, 0.71976951, 0.42860152],
  [1.00000000, 0.73288760, 0.45366838],
  [1.00000000, 0.74542112, 0.47793608],
  [1.00000000, 0.75740814, 0.50145662],
  [1.00000000, 0.76888303, 0.52427322],
  [1.00000000, 0.77987699, 0.54642268],
  [1.00000000, 0.79041843, 0.56793692],
  [1.00000000, 0.80053332, 0.58884417],
  [1.00000000, 0.81024551, 0.60916971],
  [1.00000000, 0.81957693, 0.62893653],
  [1.00000000, 0.82854786, 0.64816570],
  [1.00000000, 0.83717703, 0.66687674],
  [1.00000000, 0.84548188, 0.68508786],
  [1.00000000, 0.85347859, 0.70281616],
  [1.00000000, 0.86118227, 0.72007777],
  [1.00000000, 0.86860704, 0.73688797],
  [1.00000000, 0.87576611, 0.75326132],
  [1.00000000, 0.88267187, 0.76921169],
  [1.00000000, 0.88933596, 0.78475236],
  [1.00000000, 0.89576933, 0.79989606],
  [1.00000000, 0.90198230, 0.81465502],
  [1.00000000, 0.90963069, 0.82838210],
  [1.00000000, 0.91710889, 0.84190889],
  [1.00000000, 0.92441842, 0.85523742],
  [1.00000000, 0.93156127, 0.86836903],
  [1.00000000, 0.93853986, 0.88130458],
  [1.00000000, 0.94535695, 0.89404470],
  [1.00000000, 0.95201559, 0.90658983],
  [1.00000000, 0.95851906, 0.91894041],
  [1.00000000, 0.96487079, 0.93109690],
  [1.00000000, 0.97107439, 0.94305985],
  [1.00000000, 0.97713351, 0.95482993],
  [1.00000000, 0.98305189, 0.96640795],
  [1.00000000, 0.98883326, 0.97779486],
  [1.00000000, 0.99448139, 0.98899179],
  [1.00000000, 1.00000000, 1.00000000],
  [0.98947904, 0.99348723, 1.00000000],
  [0.97940448, 0.98722715, 1.00000000],
  [0.96975025, 0.98120637, 1.00000000],
  [0.96049223, 0.97541240, 1.00000000],
  [0.95160805, 0.96983355, 1.00000000],
  [0.94303638, 0.96443333, 1.00000000],
  [0.93480451, 0.95923080, 1.00000000],
  [0.92689056, 0.95421394, 1.00000000],
  [0.91927697, 0.94937330, 1.00000000],
  [0.91194747, 0.94470005, 1.00000000],
  [0.90488690, 0.94018594, 1.00000000],
  [0.89808115, 0.93582323, 1.00000000],
  [0.89151710, 0.93160469, 1.00000000],
  [0.88518247, 0.92752354, 1.00000000],
  [0.87906581, 0.92357340, 1.00000000],
  [0.87315640, 0.91974827, 1.00000000],
  [0.86744421, 0.91604254, 1.00000000],
  [0.86191983, 0.91245088, 1.00000000],
  [0.85657444, 0.90896831, 1.00000000],
  [0.85139976, 0.90559011, 1.00000000],
  [0.84638799, 0.90231183, 1.00000000],
  [0.84153180, 0.89912926, 1.00000000],
  [0.83682430, 0.89603843, 1.00000000],
  [0.83225897, 0.89303558, 1.00000000],
  [0.82782969, 0.89011714, 1.00000000],
  [0.82353066, 0.88727974, 1.00000000],
  [0.81935641, 0.88452017, 1.00000000],
  [0.81530175, 0.88183541, 1.00000000],
  [0.81136180, 0.87922257, 1.00000000],
  [0.80753191, 0.87667891, 1.00000000],
  [0.80380769, 0.87420182, 1.00000000],
  [0.80018497, 0.87178882, 1.00000000],
  [0.79665980, 0.86943756, 1.00000000],
  [0.79322843, 0.86714579, 1.00000000],
  [0.78988728, 0.86491137, 1.00000000],
  [0.78663296, 0.86273225, 1.00000000],
  [0.78346225, 0.86060650, 1.00000000],
  [0.78037207, 0.85853224, 1.00000000],
  [0.77735950, 0.85650771, 1.00000000],
  [0.77442176, 0.85453121, 1.00000000],
  [0.77155617, 0.85260112, 1.00000000],
  [0.76876022, 0.85071588, 1.00000000],
  [0.76603147, 0.84887402, 1.00000000],
  [0.76336762, 0.84707411, 1.00000000],
  [0.76076645, 0.84531479, 1.00000000],
  [0.75822586, 0.84359476, 1.00000000],
  [0.75574383, 0.84191277, 1.00000000],
  [0.75331843, 0.84026762, 1.00000000],
  [0.75094780, 0.83865816, 1.00000000],
  [0.74863017, 0.83708329, 1.00000000],
  [0.74636386, 0.83554194, 1.00000000],
  [0.74414722, 0.83403311, 1.00000000],
  [0.74197871, 0.83255582, 1.00000000],
  [0.73985682, 0.83110912, 1.00000000],
  [0.73778012, 0.82969211, 1.00000000]
];

function kelvinToRgb(kelvin) {
  let k = Math.max(1000, Math.min(12000, kelvin));
  let idx = (k - 1000) / 100.0;
  let i0 = Math.floor(idx);
  let i1 = Math.min(GAMMAS_RGB.length - 1, i0 + 1);
  let t = idx - i0;
  let c0 = GAMMAS_RGB[i0];
  let c1 = GAMMAS_RGB[i1];
  return {
    r: c0[0] + (c1[0] - c0[0]) * t,
    g: c0[1] + (c1[1] - c0[1]) * t,
    b: c0[2] + (c1[2] - c0[2]) * t
  };
}

var QWaylandGamma = class QWaylandGamma {
  constructor() {
    this.supported = true;
    this.serial = 0;
    this.crtcs = []; // [{ id, rampSize }]
    this._refreshing = false;
    this._pendingApply = null;
    this._colorSettings = null;
    this._monitorsSignalId = 0;
    this._init();
  }

  _init() {
    try {
      let schemaSource = Gio.SettingsSchemaSource.get_default();
      if (schemaSource && schemaSource.lookup("org.cinnamon.settings-daemon.plugins.color", true)) {
        this._colorSettings = Gio.Settings.new("org.cinnamon.settings-daemon.plugins.color");
      }
      this._monitorsSignalId = Gio.DBus.session.signal_subscribe(
        DEST, IFACE, "MonitorsChanged", PATH, null,
        Gio.DBusSignalFlags.NONE,
        () => { this._refreshResourcesAsync(); }
      );
      this._refreshResourcesAsync();
    } catch (e) {
      this.supported = false;
    }
  }

  _refreshResourcesAsync(onDone = null) {
    if (this._refreshing) {
      if (onDone) this._pendingApply = onDone;
      return;
    }
    this._refreshing = true;
    Gio.DBus.session.call(
      DEST, PATH, IFACE, "GetResources",
      null, GLib.VariantType.new("(ua(uxiiiiiuaua{sv})a(uxiausauaua{sv})a(uxuudu)ii)"),
      Gio.DBusCallFlags.NONE, -1, null,
      (conn, res) => {
        try {
          let reply = conn.call_finish(res);
          let serial = reply.get_child_value(0).get_uint32();
          let crtcs = reply.get_child_value(1);
          this.serial = serial;
          let activeIds = [];
          let n = crtcs.n_children();
          for (let i = 0; i < n; i++) {
            let c = crtcs.get_child_value(i);
            let id = c.get_child_value(0).get_uint32();
            let w = c.get_child_value(4).get_int32();
            let h = c.get_child_value(5).get_int32();
            if (w > 0 && h > 0) activeIds.push(id);
          }
          if (activeIds.length === 0) {
            this.crtcs = [];
            this._refreshing = false;
            return;
          }
          let nextCrtcs = [];
          let pending = activeIds.length;
          for (let id of activeIds) {
            Gio.DBus.session.call(
              DEST, PATH, IFACE, "GetCrtcGamma",
              new GLib.Variant("(uu)", [serial, id]),
              GLib.VariantType.new("(aqaqaq)"),
              Gio.DBusCallFlags.NONE, -1, null,
              (c2, r2) => {
                try {
                  let gRes = c2.call_finish(r2);
                  let rampSize = gRes.get_child_value(0).n_children();
                  if (rampSize >= 2) nextCrtcs.push({ id, rampSize });
                } catch (e) {}
                pending--;
                if (pending === 0) {
                  this.crtcs = nextCrtcs;
                  this._refreshing = false;
                  let cb = onDone || this._pendingApply;
                  this._pendingApply = null;
                  if (cb) cb();
                }
              }
            );
          }
        } catch (e) {
          this._refreshing = false;
          this.supported = false;
        }
      }
    );
  }

  // Soft lift: guarantees readability at the slider minimum without
  // flattening the 10-25% range into a plateau.
  //   x = peak/65535 (0..1)
  //   y = x                          for x >= _PEAK_KNEE
  //   y = _PEAK_FLOOR + (x/_PEAK_KNEE)*(_PEAK_KNEE-_PEAK_FLOOR)  below it
  // _PEAK_FLOOR = 3072/65535 (~4.7%) guarantees text is never effectively black;
  // _PEAK_KNEE = 16384/65535 (25%) is where the lift fades out.
  _PEAK_FLOOR = 3072;
  _PEAK_KNEE = 16384;

  _buildRamps(rampSize, temp, bright, gamma) {
    let rgb = kelvinToRgb(temp);
    let b = Math.max(0.1, Math.min(1.0, bright));
    let g = Math.max(0.5, Math.min(5.0, gamma));
    let invGamma = 1.0 / g;
    let applyPow = Math.abs(g - 1.0) > 1e-4;

    let red = new Array(rampSize);
    let green = new Array(rampSize);
    let blue = new Array(rampSize);

    let peak = 0;
    for (let i = 0; i < rampSize; i++) {
      let v = i / (rampSize - 1);
      let tr = v * rgb.r * b;
      let tg = v * rgb.g * b;
      let tb = v * rgb.b * b;
      if (applyPow) {
        tr = Math.pow(tr, invGamma);
        tg = Math.pow(tg, invGamma);
        tb = Math.pow(tb, invGamma);
      }
      peak = Math.max(peak, tr, tg, tb);
    }

    // Soft lift (see _PEAK_FLOOR/_PEAK_KNEE): scale ramps towards a
    // minimum peak while keeping the low-end ordering intact; above
    // the knee the ramp is untouched. Rescaling preserves the
    // temp/gamma color balance.
    let scale = 1.0;
    let floorF = this._PEAK_FLOOR / 65535;
    let kneeF = this._PEAK_KNEE / 65535;
    if (peak > 0 && peak < kneeF) {
      let target = floorF + (peak / kneeF) * (kneeF - floorF);
      scale = target / peak;
    }

    for (let i = 0; i < rampSize; i++) {
      let v = i / (rampSize - 1);
      let tr = v * rgb.r * b;
      let tg = v * rgb.g * b;
      let tb = v * rgb.b * b;
      if (applyPow) {
        tr = Math.pow(tr, invGamma);
        tg = Math.pow(tg, invGamma);
        tb = Math.pow(tb, invGamma);
      }
      red[i]   = Math.max(0, Math.min(65535, Math.round(tr * scale * 65535)));
      green[i] = Math.max(0, Math.min(65535, Math.round(tg * scale * 65535)));
      blue[i]  = Math.max(0, Math.min(65535, Math.round(tb * scale * 65535)));
    }
    return [red, green, blue];
  }

  apply(temp, bright, gamma, _retried = false) {
    if (!this.supported) return;
    if (this._colorSettings && this._colorSettings.get_boolean("night-light-enabled")) {
      this._colorSettings.set_boolean("night-light-enabled", false);
    }
    if (this.crtcs.length === 0) {
      this._refreshResourcesAsync(() => this.apply(temp, bright, gamma, true));
      return;
    }

    for (let crtc of this.crtcs) {
      let [red, green, blue] = this._buildRamps(crtc.rampSize, temp, bright, gamma);
      Gio.DBus.session.call(
        DEST, PATH, IFACE, "SetCrtcGamma",
        new GLib.Variant("(uuaqaqaq)", [this.serial, crtc.id, red, green, blue]),
        null, Gio.DBusCallFlags.NONE, -1, null,
        (conn, res) => {
          try {
            conn.call_finish(res);
          } catch (e) {
            if (!_retried) {
              this._refreshResourcesAsync(() => this.apply(temp, bright, gamma, true));
            }
          }
        }
      );
    }
  }

  restore() {
    if (!this.supported) return;
    this.apply(6500, 1.0, 1.0);
  }

  destroy() {
    if (this._monitorsSignalId) {
      Gio.DBus.session.signal_unsubscribe(this._monitorsSignalId);
      this._monitorsSignalId = 0;
    }
  }
};
