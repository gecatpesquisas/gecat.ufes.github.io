/* Painel "Americanas e pares, ano a ano" (PT e EN). Dados: DFP consolidadas, CVM. */
(function () {
  const DATA = {"income":{"fixed":-0.1307,"rows":[[0.0488,[-0.0266,0.0261,0.0904,0.1326,0.1357,0.1603,0.1755,0.2711]],[0.038,[0.003,0.0105,0.0861,0.0894,0.1148,0.1372,0.3416]],[0.0363,[-0.0014,0.0276,0.0889,0.0945,0.0985,0.1191,0.1897]],[0.0363,[0.0201,0.035,0.0947,0.0992,0.1081,0.1103,0.1737]],[0.0251,[0.0198,0.0273,0.0697,0.1009,0.1044,0.1148,0.1602]],[0.0038,[-0.0124,-0.012,-0.0051,0.0009,0.0589,0.079,0.1088,0.1502]],[0.0014,[-0.0311,-0.0194,-0.0058,0.0157,0.0452,0.1066,0.107,0.136]],[0.0039,[-0.0229,0.0111,0.0638,0.0739,0.0954,0.1132,0.1323,0.1703]],[0.0083,[-0.0134,0.01,0.028,0.0789,0.0805,0.1352,0.1359,0.1548]],[0.0205,[-0.0681,-0.052,-0.0355,0.0566,0.1048,0.1246,0.1552,0.1722,0.1833,0.2794]],[0.0095,[-0.468,-0.1075,-0.0446,-0.0287,-0.0276,-0.0022,0.0198,0.0344,0.0411,0.0413,0.0527,0.0821,0.093]],[0.0114,[-0.3732,-0.0825,-0.0213,-0.009,0.024,0.0308,0.0328,0.0432,0.045,0.0776,0.0804,0.1213,0.1949]],[-0.29,[-0.1517,-0.0862,-0.013,-0.0097,-0.0069,0.0001,0.0036,0.0147,0.0168,0.0286,0.0363,0.0603,0.1098,0.1255]]]},"cash":{"fixed":-0.0538,"rows":[[0.0793,[-0.2842,0.0687,0.0859,0.0925,0.1453,0.1481,0.1539,0.2913]],[0.0929,[-0.0671,-0.0514,0.0286,0.0409,0.0771,0.1116,0.1605]],[0.0331,[-0.0131,0.0558,0.0926,0.1003,0.1113,0.1495,0.1971]],[0.1273,[-0.024,0.0973,0.1011,0.1076,0.1127,0.1269,0.1853]],[-0.0118,[0.0279,0.04,0.0535,0.103,0.1309,0.1562,0.1676]],[0.0421,[0.0517,0.0582,0.0875,0.1146,0.1409,0.1451,0.146,0.1615]],[-0.0584,[-0.0165,0.0487,0.0594,0.0797,0.1164,0.1191,0.1357,0.1559]],[0.021,[-0.0039,0.0032,0.004,0.0465,0.0585,0.0668,0.1306,0.1917]],[0.0542,[0.0249,0.0294,0.0349,0.0422,0.0646,0.1075,0.1122,0.1666]],[0.0838,[-0.3785,-0.1043,-0.0686,0.019,0.0569,0.0681,0.0948,0.1772,0.1961,0.2449]],[0.0483,[-0.1728,-0.1294,-0.0758,0.0132,0.0263,0.0323,0.0516,0.1002,0.1028,0.1103,0.1316,0.1559,0.2276]],[-0.0173,[-0.1771,-0.0402,-0.0261,0.0013,0.0022,0.0334,0.0338,0.0518,0.063,0.0657,0.0658,0.083,0.0854]],[-0.1394,[0.0193,0.0411,0.0588,0.0717,0.0765,0.0798,0.0871,0.0878,0.1257,0.1307,0.1379,0.1449,0.2114,0.4638]]]},"accrual":{"fixed":-0.077,"rows":[[-0.0305,[-0.131,-0.1278,-0.0125,-0.0021,0.0301,0.0639,0.1852,0.2577]],[-0.055,[0.0123,0.0256,0.0452,0.0619,0.0701,0.0862,0.1811]],[0.0032,[-0.1695,-0.0304,-0.0128,-0.0037,0.0118,0.0387,0.0894]],[-0.0909,[-0.0919,-0.0905,-0.0084,0.0069,0.0131,0.0441,0.061]],[0.0369,[-0.0979,-0.0832,-0.0265,-0.0006,0.004,0.0609,0.0613]],[-0.0383,[-0.1606,-0.1581,-0.0999,-0.0619,-0.0568,-0.0363,0.0007,0.0357]],[0.0598,[-0.1474,-0.099,-0.0493,-0.0329,-0.0287,-0.0142,0.0107,0.0169]],[-0.0171,[-0.0214,-0.0189,-0.0174,0.0071,0.0154,0.0286,0.0606,0.0857]],[-0.0459,[-0.0861,-0.0556,-0.0194,0.0031,0.0144,0.0236,0.0277,0.1199]],[-0.0632,[-0.1036,-0.071,-0.0526,-0.0409,-0.0003,0.0345,0.0362,0.0885,0.2408,0.4833]],[-0.0388,[-0.3922,-0.1455,-0.1398,-0.1277,-0.1215,-0.1125,-0.1118,-0.0578,-0.0501,0.015,0.0414,0.1007,0.2139]],[0.0287,[-0.425,-0.0563,-0.0428,-0.0398,-0.0323,-0.0226,-0.0208,0.0147,0.0306,0.0359,0.0441,0.201,0.2351]],[-0.1506,[-0.447,-0.2966,-0.2241,-0.1256,-0.1016,-0.0968,-0.0947,-0.0944,-0.0928,-0.0729,-0.0441,-0.0114,0.0093,0.0845]]]},"jones":{"fixed":-0.0479,"rows":[[-0.0191,[-0.1161,-0.1022,0.0178,0.0605,0.0726,0.141,0.1884,0.2753]],[-0.0477,[0.0408,0.0477,0.0549,0.0593,0.0746,0.1144,0.1851]],[0.0056,[-0.1775,-0.0218,-0.0042,0.0164,0.042,0.0481,0.0636]],[-0.0977,[-0.0611,-0.0537,0.0352,0.0424,0.049,0.069,0.1138]],[0.026,[-0.0965,-0.0696,-0.0423,-0.0199,0.0077,0.087,0.1103]],[-0.0023,[-0.131,-0.1162,-0.0665,-0.0291,0.0296,0.048,0.0622,0.0828]],[0.08,[-0.1097,-0.0776,-0.0298,-0.0133,0.0156,0.016,0.0197,0.0212]],[0.0138,[-0.0733,-0.0484,-0.0374,-0.0276,-0.0082,0.0236,0.0408,0.0823]],[-0.0334,[-0.18,-0.0596,-0.0005,-0.0,0.0119,0.0341,0.0361,0.1307]],[-0.0457,[-0.1074,-0.0457,-0.03,-0.0277,0.0188,0.0919,0.1173,0.1348,0.2929,0.2929]],[-0.0055,[-0.3736,-0.1226,-0.104,-0.0908,-0.0752,-0.0685,-0.0581,-0.051,0.0221,0.0515,0.1102,0.1799,0.2397]],[0.0557,[-0.398,-0.0165,-0.0113,0.0068,0.0188,0.0232,0.0388,0.0619,0.0635,0.0774,0.0789,0.2449,0.2929]],[-0.1386,[-0.4368,-0.2993,-0.1994,-0.1087,-0.0884,-0.0856,-0.0837,-0.0801,-0.0793,-0.0637,-0.0138,0.003,0.0235,0.0778]]]},"modified":{"fixed":-0.051,"rows":[[-0.0172,[-0.1141,-0.1014,0.0186,0.0616,0.0732,0.142,0.1903,0.2861]],[-0.0473,[0.0414,0.0481,0.0567,0.0596,0.0757,0.1152,0.1869]],[-0.0012,[-0.1896,-0.0106,0.0,0.023,0.0488,0.0514,0.0702]],[-0.0949,[-0.0565,-0.0525,-0.007,0.0519,0.0533,0.0812,0.1272]],[0.0283,[-0.0953,-0.0696,-0.0393,-0.007,0.0147,0.1067,0.1202]],[-0.002,[-0.1319,-0.118,-0.0678,-0.0292,0.0315,0.0459,0.0624,0.0852]],[0.08,[-0.1171,-0.0806,-0.0263,-0.0134,0.02,0.021,0.026,0.0269]],[0.0117,[-0.0549,-0.042,-0.0099,-0.0085,0.0044,0.0366,0.0526,0.0815]],[-0.0343,[-0.1559,-0.0621,-0.0039,0.0091,0.0131,0.0399,0.0478,0.1497]],[-0.0403,[-0.0943,-0.0357,-0.0262,-0.0043,0.0364,0.1137,0.1182,0.137,0.2902,0.2902]],[-0.0038,[-0.3733,-0.1249,-0.0988,-0.0917,-0.0712,-0.0679,-0.0552,-0.0518,0.0234,0.054,0.1101,0.1856,0.2461]],[0.0526,[-0.3988,-0.0152,-0.0132,0.0072,0.0154,0.0188,0.0384,0.0576,0.0634,0.0752,0.0762,0.2434,0.2902]],[-0.1407,[-0.4365,-0.3036,-0.2004,-0.1078,-0.0902,-0.0862,-0.0819,-0.0814,-0.0783,-0.0638,-0.0126,0.0061,0.0268,0.0792]]]},"kothari":{"fixed":0.1535,"rows":[[-0.0504,[-0.2295,-0.0998,-0.0816,-0.0674,-0.0425,-0.0217,0.024,0.284]],[-0.0455,[0.0026,0.0207,0.0391,0.0506,0.082,0.0863,0.1185]],[0.0229,[-0.1512,-0.0261,0.0007,0.0125,0.0381,0.0419,0.0583]],[-0.073,[-0.1421,-0.0752,-0.0225,-0.0183,-0.0177,0.0188,0.0712]],[0.0598,[-0.0963,-0.0514,-0.041,-0.0355,0.0124,0.0591,0.0646]],[0.0337,[-0.1288,-0.0876,-0.0498,-0.0469,-0.032,-0.0187,0.0229,0.0441]],[0.0938,[-0.0914,-0.0745,-0.0629,-0.0514,-0.0428,-0.0071,0.0009,0.044]],[0.0305,[-0.0731,-0.0332,0.0105,0.0207,0.0249,0.0374,0.0401,0.0598]],[-0.0167,[-0.1383,-0.0565,-0.0197,-0.0191,-0.0021,0.0103,0.0161,0.0749]],[-0.0254,[-0.0931,-0.0713,-0.031,-0.0302,0.0171,0.0219,0.0289,0.1593,0.2788,0.284]],[-0.0002,[-0.1366,-0.0911,-0.0725,-0.0715,-0.0572,-0.0565,-0.0478,0.0313,0.0493,0.0539,0.1353,0.1791,0.2359]],[0.0164,[-0.0856,-0.0492,-0.0372,-0.0364,-0.035,-0.0275,-0.0252,-0.0108,-0.0038,0.0619,0.1095,0.2029,0.2167]],[0.1069,[-0.4229,-0.1814,-0.1406,-0.119,-0.0856,-0.0819,-0.0597,-0.0548,-0.053,-0.0405,-0.0053,0.0001,0.0363,0.0722]]]},"dd":{"fixed":-0.2292,"rows":[[0.0275,[-0.0543,-0.0246,0.0386,0.0544,0.091,0.2172,0.3133]],[0.0432,[0.0042,0.0207,0.0585,0.0629,0.0784,0.083,0.1728]],[-0.1054,[-0.1127,-0.0159,0.0163,0.0231,0.0791,0.0805,0.0835]],[0.0236,[-0.0526,-0.0405,0.0152,0.0387,0.042,0.0462,0.0795]],[-0.0582,[-0.0709,-0.0069,0.0338,0.04,0.0457,0.0472,0.0664]],[0.0587,[-0.0583,-0.034,-0.0082,0.0036,0.0235,0.0291,0.03,0.0403]],[0.0857,[-0.051,-0.0295,-0.0184,-0.0133,0.0078,0.0162,0.0306,0.0445]],[0.0778,[-0.054,-0.0183,-0.0062,0.0363,0.0448,0.0633,0.0691,0.1201]],[-0.0145,[-0.0322,0.0009,0.0072,0.0148,0.0281,0.0739,0.0798,0.3175]],[-0.0132,[-0.2033,-0.0358,-0.006,0.0108,0.0236,0.0248,0.0715,0.0817,0.3287,0.3287]],[0.0044,[-0.1457,-0.0864,-0.078,-0.0421,-0.0374,-0.0233,0.0002,0.0003,0.0207,0.0415,0.0426,0.0577,0.0867]],[0.0563,[-0.2292,-0.0754,-0.054,-0.0493,-0.0414,-0.0404,-0.0276,-0.0274,-0.0271,-0.027,0.0055,0.0106,0.0267]],[-0.2292,[-0.1164,-0.0551,-0.0517,-0.048,-0.0417,-0.0405,-0.0088,0.0165,0.0206,0.0275,0.031,0.0552,0.0574,0.1975]]]},"debt":{"fixed":0.7434,"rows":[[0.5181,[0.0,0.1243,0.1744,0.182,0.1973,0.2673,0.2803,0.3264]],[0.5232,[0.0,0.0757,0.1458,0.1517,0.2809,0.3735,0.4047]],[0.5643,[0.0,0.1473,0.1478,0.2182,0.3138,0.3163,0.3489]],[0.5441,[0.0,0.1213,0.1398,0.2801,0.2944,0.3074,0.3947]],[0.4755,[0.0,0.1248,0.1688,0.2316,0.3236,0.3674,0.3839]],[0.5244,[0.0,0.1442,0.2016,0.2649,0.3245,0.3303,0.3314,0.3877]],[0.5587,[0.0,0.1169,0.2157,0.2526,0.2897,0.303,0.3169,0.3252]],[0.5674,[0.0,0.1175,0.1719,0.1731,0.2326,0.2479,0.2781,0.3636]],[0.554,[0.0,0.0518,0.1066,0.2112,0.2181,0.2289,0.2998,0.3617]],[0.5359,[0.0,0.0088,0.0429,0.1279,0.1395,0.2331,0.263,0.2681,0.3459,0.4049]],[0.4613,[0.0,0.0684,0.1193,0.1657,0.1748,0.2239,0.2312,0.2898,0.2907,0.3157,0.4012,0.4616,0.7595]],[0.2772,[0.0,0.0874,0.1148,0.1585,0.1588,0.1619,0.177,0.2667,0.2965,0.3205,0.4447,0.4632,1.1376]],[1.2354,[0.0,0.031,0.0863,0.1175,0.1444,0.1824,0.2234,0.2797,0.2889,0.3105,0.3131,0.3329,0.4247,0.4938]]]},"terms":{"fixed":485.8178,"rows":[[131.2927,[30.4452,67.3029,71.9895,77.351,94.7387,106.0977,127.915,129.6989]],[121.3504,[33.7699,51.2771,61.5951,68.7267,106.7578,110.8489,135.1233]],[132.4012,[26.3813,55.5942,60.7694,68.3554,92.9033,100.5566,125.0505]],[152.5941,[23.3595,53.2687,55.3113,75.3173,90.8651,102.0618,142.3731]],[147.3464,[41.9367,49.6452,50.6757,90.923,93.3244,97.1029,112.4011]],[149.5313,[36.2319,41.3608,77.0784,79.337,82.9298,103.2815,106.5525,133.0034]],[128.8367,[34.6761,69.6074,72.326,95.0259,129.2694,130.278,167.6596,192.3192]],[138.5745,[51.0241,80.7245,84.821,102.9611,125.4482,142.501,167.8287,186.0585]],[153.9512,[48.5836,74.1474,104.7643,115.3562,121.6579,133.7089,171.6294,178.941]],[180.0266,[53.7752,78.9644,104.4529,106.5284,124.2517,124.2931,149.0723,155.7995,184.9252,228.502]],[180.3249,[120.632,127.2102,137.692,139.77,141.3161,151.2179,153.4284,154.6813,156.8903,161.1436,171.945,173.746,190.6057]],[195.348,[100.4559,112.9956,117.1027,119.3054,128.8451,129.4298,135.7013,138.1733,144.2096,149.368,155.1347,161.1088,182.9767]],[390.9956,[88.9313,92.2985,96.8329,97.9486,103.2081,115.0457,115.97,116.4753,123.9933,127.9061,169.3358,175.2187,185.1163,218.1277]]]},"cover":{"fixed":-1.6124,"rows":[[1.2151,[0.6737,4.3424,6.71,7.2372,7.3618,7.6473,11.1939]],[1.0124,[0.8968,0.9828,0.9903,4.6652,8.248,9.942,10.4612]],[1.0922,[0.6503,1.4147,2.9014,4.3566,6.6743,6.8541,9.1431]],[1.1501,[1.1966,1.5674,2.7465,5.4172,7.364,7.4507,8.9393]],[0.9196,[0.9709,1.0737,2.0183,4.2899,5.8697,6.3091,9.8872]],[0.7938,[0.2661,0.5499,0.6154,1.5439,4.0492,4.703,4.7789]],[0.6691,[0.0434,0.4418,0.9362,1.1236,5.0469,5.1142,5.4892]],[0.6689,[-0.1075,0.6658,1.7041,3.7485,4.2166,7.0735,7.648]],[0.7879,[1.7446,2.1013,2.5234,3.1194,4.4035,8.4313,11.1939]],[0.8982,[-0.4519,1.6788,1.8115,2.7886,3.4271,5.201,7.9703,8.975]],[0.8193,[-1.6336,-1.6336,-0.7274,-0.3144,-0.1843,-0.1125,0.8936,1.3885,2.0711,2.3219,3.0163,7.1916]],[0.5416,[-1.6336,-0.8655,0.0257,0.3463,0.3986,1.0669,1.1469,1.4258,1.4603,3.303,4.3768,11.1939]],[-1.2961,[-0.7663,-0.4181,0.282,0.446,0.5368,0.5488,0.8091,0.9173,1.0608,1.0805,1.9358,2.9906,4.45]]]}};
  window.AmericanasPanel = DATA;
  const EN = document.documentElement.lang.toLowerCase().startsWith('en'), LOC = EN ? 'en-US' : 'pt-BR', t = (pt, en) => EN ? en : pt, $ = id => document.getElementById(id);
  const num = (v, d) => { const s = Math.abs(v).toLocaleString(LOC, { minimumFractionDigits: d, maximumFractionDigits: d }); return (v < 0 && Number(Math.abs(v).toFixed(d)) !== 0 ? '\u2212' : '') + s; };
  const pct = v => num(v * 100, 1) + '%', day = v => num(v, 0), times = v => num(v, 2);
  const INK = '#1d1d1b', SOFT = '#8b8b86', MARK = '#2f767b', PAPER = '#f7f8f7', FIRST = 2010, LAST = 2022, FIX = 2021, H = 300, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ITEMS = [
    [t('Resultado', 'Performance'), [['income', t('Lucro sobre ativo inicial', 'Income to opening assets'), pct], ['cash', t('Caixa sobre ativo inicial', 'Cash flow to opening assets'), pct], ['accrual', t('Accruals totais', 'Total accruals'), pct]]],
    [t('Accrual anormal', 'Abnormal accrual'), [['jones', 'Jones', pct], ['modified', t('Jones Modificado', 'Modified Jones'), pct], ['kothari', 'Kothari', pct], ['dd', 'Dechow-Dichev', pct]]],
    [t('Dívida e fornecedores', 'Debt and suppliers'), [['debt', t('Dívida sobre ativo', 'Debt to assets'), pct], ['terms', t('Prazo de pagamento (dias)', 'Days payable'), day], ['cover', t('Lucro operacional sobre juros', 'Operating income to interest'), times]]]
  ];
  const INFO = {}; ITEMS.forEach(([, list]) => list.forEach(([k, name, f]) => { INFO[k] = { name, f }; }));
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const st = { key: 'jones', year: 2016, fixed: false }; let frame = 0, timer = 0, at = 2016, cells = {};

  function values(k, year) {
    const [pub, peers] = DATA[k].rows[year - FIRST], own = st.fixed && year === FIX ? DATA[k].fixed : pub, without = mean(peers);
    return { own, pub, peers, without, withIt: (without * peers.length + own) / (peers.length + 1), rank: 1 + peers.filter(v => v > own).length, n: peers.length + 1 };
  }
  const el = (tag, attrs, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const a in attrs) e.setAttribute(a, attrs[a]); if (text !== undefined) e.textContent = text; return e; };
  const years = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
  function ticks(lo, hi) { const raw = (hi - lo) / 5, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(k => k * p).find(s => s >= raw), out = []; for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : v); return out; }

  // "until" pode ser fracionário: a linha cresce entre um ano e o seguinte.
  function draw(until) {
    at = until;
    const box = $('pn-chart'), w = Math.max(280, box.clientWidth), left = 50, right = 84, f = INFO[st.key].f, all = years.map(y => values(st.key, y));
    const span = all.flatMap(v => [v.own, v.pub, v.without, v.withIt]).concat(DATA[st.key].fixed, 0), pad = (Math.max(...span) - Math.min(...span)) * .08, lo = Math.min(...span) - pad, hi = Math.max(...span) + pad;
    const x = y => left + 12 + (y - FIRST) / (LAST - FIRST) * (w - left - right - 18), y = v => 12 + (hi - v) / (hi - lo) * (H - 44);
    const svg = el('svg', { width: w, height: H, viewBox: `0 0 ${w} ${H}`, role: 'img', 'aria-label': INFO[st.key].name + t(': Americanas, pares sem ela e pares com ela', ': Americanas, peers without it, and peers with it') }), add = (g, a, s) => svg.appendChild(el(g, a, s));
    add('line', { x1: left, x2: left, y1: 12, y2: H - 32, stroke: INK }); add('line', { x1: left, x2: w - right, y1: H - 32, y2: H - 32, stroke: INK });
    ticks(lo, hi).forEach(v => { add('line', { x1: left - 5, x2: left, y1: y(v), y2: y(v), stroke: INK }); add('text', { x: left - 9, y: y(v) + 4, 'text-anchor': 'end', class: 'sim-axis' }, st.key === 'terms' ? num(v, 0) : st.key === 'cover' ? num(v, 0) : num(v * 100, 0) + '%'); });
    if (lo < 0) add('line', { x1: left, x2: w - right, y1: y(0), y2: y(0), stroke: SOFT, 'stroke-width': .8 });
    years.forEach(q => { add('line', { x1: x(q), x2: x(q), y1: H - 32, y2: H - 27, stroke: INK }); if (w > 620 || (q - FIRST) % 3 === 0) add('text', { x: x(q), y: H - 12, 'text-anchor': 'middle', class: 'sim-axis' }, String(q)); });
    add('line', { x1: x(until), x2: x(until), y1: 12, y2: H - 32, stroke: MARK, 'stroke-width': 1 });
    all.forEach((v, i) => { if (years[i] <= until + .01) v.peers.forEach(p => { if (p >= lo && p <= hi) add('line', { x1: x(years[i]) - 4, x2: x(years[i]) + 4, y1: y(p), y2: y(p), stroke: SOFT, 'stroke-width': 1, opacity: .75 }); }); });
    const base = Math.floor(until + 1e-6) - FIRST, part = until + 1e-6 - Math.floor(until + 1e-6);
    const path = q => { const pts = all.slice(0, base + 1).map((v, i) => [x(years[i]), y(v[q])]); if (part > .001 && all[base + 1]) pts.push([x(until), y(all[base][q] + (all[base + 1][q] - all[base][q]) * part)]); return pts; };
    const own = path('own'), no = path('without'), yes = path('withIt'), line = p => p.map(v => v.join(',')).join(' ');
    add('polyline', { points: line(no), fill: 'none', stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '5 3' });
    add('polyline', { points: line(yes), fill: 'none', stroke: MARK, 'stroke-width': 1.6 });
    add('polyline', { points: line(own), fill: 'none', stroke: INK, 'stroke-width': 1.8 });
    all.slice(0, base + 1).forEach((v, i) => add('circle', { cx: x(years[i]), cy: y(v.own), r: years[i] === Math.round(until) ? 5 : 3, fill: INK }));
    if (until >= FIX - .01) {
      const other = st.fixed ? all[FIX - FIRST].pub : DATA[st.key].fixed;
      add('line', { x1: x(FIX), x2: x(FIX), y1: y(all[FIX - FIRST].own), y2: y(other), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '1 3' }); add('circle', { cx: x(FIX), cy: y(other), r: 4.5, fill: PAPER, stroke: INK, 'stroke-width': 1.4 });
      add('text', { x: x(FIX) - 9, y: y(other) + 4, 'text-anchor': 'end', class: 'sim-label' }, st.fixed ? t('publicado', 'published') : t('corrigido', 'restated'));
    }
    // Rótulos ao lado da linha, com distância mínima entre eles.
    const tags = [['Americanas', own, INK], [t('sem ela', 'without it'), no, INK], [t('com ela', 'with it'), yes, MARK]].map(([s, p, c]) => ({ s, c, y: p[p.length - 1][1] + 4 })).sort((a, b) => a.y - b.y);
    for (let r = 0; r < 6; r++) for (let i = 1; i < 3; i++) { const gap = 16 - (tags[i].y - tags[i - 1].y); if (gap > 0) { tags[i].y += gap / 2; tags[i - 1].y -= gap / 2; } }
    const over = tags[2].y - (H - 36); if (over > 0) tags.forEach(g => { g.y -= over; });
    const tx = x(until) + 10; tags.forEach(g => add('text', { x: tx, y: g.y, class: 'sim-label', style: 'fill:' + g.c }, g.s));
    const hit = add('rect', { x: left, y: 0, width: w - left - right + 14, height: H, fill: 'transparent', style: 'cursor:pointer' });
    hit.addEventListener('click', e => { stop(); go(Math.round(FIRST + (e.clientX - svg.getBoundingClientRect().left - x(FIRST)) / (x(LAST) - x(FIRST)) * (LAST - FIRST))); });
    box.replaceChildren(svg);
  }

  function build() {
    const body = $('pn-body');
    ITEMS.forEach(([group, list]) => {
      const g = body.insertRow(); g.className = 'pn-group'; g.appendChild(Object.assign(document.createElement('th'), { colSpan: 5, scope: 'colgroup', textContent: group }));
      list.forEach(([k, name, f]) => {
        const tr = body.insertRow(), th = document.createElement('th'), b = Object.assign(document.createElement('button'), { type: 'button', textContent: name });
        th.scope = 'row'; th.appendChild(b); tr.appendChild(th); b.addEventListener('click', () => { pick(k); });
        cells[k] = { tr, b, f, td: [0, 1, 2, 3].map(() => tr.insertCell()), now: null };
      });
    });
    $('pn-key').innerHTML = ''; ITEMS.forEach(([group, list]) => { const o = document.createElement('optgroup'); o.label = group; list.forEach(([k, name]) => o.appendChild(new Option(name, k))); $('pn-key').appendChild(o); });
  }
  function table(k) {
    for (const key in cells) {
      const c = cells[key], v = values(key, st.year), goal = [v.own, v.without, v.withIt], from = c.now || goal;
      c.td.slice(0, 3).forEach((td, i) => { td.textContent = c.f(from[i] + (goal[i] - from[i]) * k); });
      c.td[3].textContent = v.rank + t('ª de ', ' of ') + v.n; c.td[3].style.fontWeight = v.rank === 1 ? 700 : 400;
      if (k >= 1) c.now = goal;
      c.tr.classList.toggle('on', key === st.key); c.b.setAttribute('aria-pressed', key === st.key);
    }
  }
  function words() {
    const v = values(st.key, st.year), { name, f } = INFO[st.key], out = [];
    out.push(t(`${st.year}, ${name.toLowerCase().replace(/^jones/, 'Jones').replace('kothari', 'Kothari').replace('dechow-dichev', 'Dechow-Dichev').replace(' modificado', ' Modificado')}: Americanas ${f(v.own)}, média dos pares sem ela ${f(v.without)}.`, `${st.year}, ${name}: Americanas ${f(v.own)}, peer mean without it ${f(v.without)}.`));
    out.push(t(`Com ela na conta, a média ${f(v.withIt) === f(v.without) ? 'não muda' : 'vai a ' + f(v.withIt)}.`, `With it included, the mean ${f(v.withIt) === f(v.without) ? 'does not change' : 'moves to ' + f(v.withIt)}.`));
    out.push(v.rank === 1 ? t(`É o maior valor entre as ${v.n} empresas.`, `It is the largest value among the ${v.n} firms.`) : v.rank === v.n ? t(`É o menor valor entre as ${v.n} empresas.`, `It is the smallest value among the ${v.n} firms.`) : t(`É o ${v.rank}º maior valor entre as ${v.n} empresas.`, `It ranks ${v.rank} of ${v.n} firms, from largest to smallest.`));
    if (st.year === FIX && st.key === 'debt' && !st.fixed) out.push(t('No balanço publicado, a empresa mais endividada de 2010 a 2019 parecia ter dívida próxima da média dos pares.', 'In the published statements, the most indebted firm from 2010 to 2019 seemed to have debt close to the peer mean.'));
    if (st.year === 2016 && ['accrual', 'jones', 'modified', 'kothari', 'dd'].includes(st.key)) out.push(t('Foi o ano do fim da recessão iniciada em 2014. Não identificamos um fato específico da empresa.', 'It was the final year of the recession that began in 2014. We did not identify a company-specific event.'));
    if (st.year === FIX && st.key === 'dd') out.push(t('Este modelo usa o caixa de 2022, que só foi conhecido depois da divulgação.', 'This model uses 2022 cash flow, known only after the disclosure.'));
    if (st.year === LAST) out.push(t('O balanço de 2022 já saiu com os números corrigidos.', 'The 2022 statements were already published with corrected numbers.'));
    $('pn-read').textContent = out.join(' ');
  }
  function paintControls() {
    $('pn-year').value = st.year; $('pn-year-out').textContent = st.year; $('pn-key').value = st.key; $('pn-head').textContent = st.year + (st.year === FIX ? st.fixed ? t(', corrigido', ', restated') : t(', publicado', ', published') : '');
    $('pn-version').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.value === 'fixed') === st.fixed));
    document.querySelectorAll('#pn-scenes button').forEach(b => { const [k, y, x] = b.dataset.scene.split(','); b.setAttribute('aria-pressed', !timer && k === st.key && +y === st.year && (x === '1') === st.fixed); });
  }
  function go(year, still) {
    st.year = Math.max(FIRST, Math.min(LAST, year)); paintControls(); words();
    const from = at, start = performance.now(), length = still || calm ? 0 : Math.min(1200, 500 + 60 * Math.abs(st.year - from)); cancelAnimationFrame(frame);
    const step = now => { const k = length ? Math.max(0, Math.min(1, (now - start) / length)) : 1; draw(from + (st.year - from) * k); table(k); if (k < 1) frame = requestAnimationFrame(step); };
    step(start);
  }
  function pick(k) { stop(); st.key = k; go(st.year); }
  let auto = true, scene = 0;
  // Começa sozinho quando aparece na tela, espera quando sai e para de vez quando a pessoa mexe.
  function whenSeen(box, start, pause) {
    if (calm || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) start(); else pause(); }, { threshold: .6 }).observe(box);
  }
  // Roteiro: a série de Jones, depois a dívida, depois 2021 corrigido, e recomeça.
  const TOUR = []; years.forEach(y => TOUR.push(['jones', y, false, y === 2016 ? 5200 : y === LAST ? 3000 : 1000])); years.filter(y => y <= FIX).forEach(y => TOUR.push(['debt', y, false, y === FIX ? 5200 : 800])); TOUR.push(['debt', FIX, true, 6000]);
  function pause() { if (!timer) return; clearTimeout(timer); timer = 0; $('pn-play').textContent = t('Assistir', 'Play'); $('pn-read').setAttribute('aria-live', 'polite'); paintControls(); }
  function stop() { auto = false; pause(); }
  function tick() {
    const [k, y, fixed, hold] = TOUR[scene]; scene = (scene + 1) % TOUR.length;
    if (k !== st.key || y === FIRST) at = Math.min(at, y);
    st.key = k; st.fixed = fixed; timer = setTimeout(tick, hold); go(y, y === FIRST);
  }
  function play() { if (timer) return; $('pn-play').textContent = t('Pausar', 'Pause'); $('pn-read').setAttribute('aria-live', 'off'); tick(); }
  $('pn-play').addEventListener('click', () => { if (timer) stop(); else play(); });
  $('pn-year').addEventListener('input', e => { stop(); go(Number(e.target.value)); });
  $('pn-key').addEventListener('change', e => pick(e.target.value));
  $('pn-version').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { stop(); st.fixed = b.dataset.value === 'fixed'; go(FIX); }));
  document.querySelectorAll('#pn-scenes button').forEach(b => b.addEventListener('click', () => { stop(); const [k, y, x] = b.dataset.scene.split(','); st.key = k; st.fixed = x === '1'; go(+y); }));
  build(); go(2016, true); whenSeen($('pn-chart'), () => { if (auto) play(); }, pause);
  let width = innerWidth; addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; draw(at); } });
})();

/* Figura 3: a fila de investigação, do maior para o menor valor em cada ano. */
(function () {
  const DATA = window.AmericanasPanel, EN = document.documentElement.lang.toLowerCase().startsWith('en'), t = (pt, en) => EN ? en : pt, $ = id => document.getElementById(id);
  const num = (v, d) => v.toLocaleString(EN ? 'en-US' : 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const INK = '#1d1d1b', SOFT = '#a9a9a3', MARK = '#2f767b', H = 330, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const a in attrs) e.setAttribute(a, attrs[a]); if (text !== undefined) e.textContent = text; return e; };
  const places = k => DATA[k].rows.slice(0, 12).map(([own, peers]) => ({ rank: 1 + peers.filter(v => v > own).length, n: peers.length + 1 }));
  let key = 'jones', shown = places(key).map(p => p.rank), frame = 0;
  function draw(ranks, k) {
    const box = $('qu-chart'), w = Math.max(280, box.clientWidth), list = places(key), left = 34, right = 10, x = i => left + 14 + i / 11 * (w - left - right - 28), y = r => 22 + (r - 1) * 20;
    const svg = el('svg', { width: w, height: H, viewBox: `0 0 ${w} ${H}`, role: 'img', 'aria-label': t('Posição da Americanas em cada ano', 'Position of Americanas in each year') }), add = (g, a, s) => svg.appendChild(el(g, a, s));
    add('rect', { x: left, y: y(1) - 10, width: w - left - right, height: k * 20, fill: '#e4e4df' });
    [1, 5, 10, 14].forEach(r => add('text', { x: left - 8, y: y(r) + 4, 'text-anchor': 'end', class: 'sim-axis' }, r + t('ª', '')));
    list.forEach((p, i) => {
      for (let r = 1; r <= p.n; r++) add('circle', { cx: x(i), cy: y(r), r: 3, fill: 'none', stroke: SOFT, 'stroke-width': 1 });
      add('circle', { cx: x(i), cy: y(ranks[i]), r: 6, fill: i === 11 ? MARK : INK });
      if (w > 620 || i % 3 === 0 || i === 11) if (w > 620 || i !== 9) add('text', { x: x(i), y: H - 8, 'text-anchor': 'middle', class: 'sim-axis' }, String(2010 + i));
    });
    box.replaceChildren(svg);
  }
  function words(k) {
    const list = places(key), hits = list.filter(p => p.rank <= k).length, luck = list.reduce((s, p) => s + Math.min(1, k / p.n), 0), last = list[11].rank;
    $('qu-top-out').textContent = k;
    $('qu-read').textContent = t(
      `Se alguém investigasse ${k === 1 ? 'só a primeira empresa' : 'as ' + k + ' primeiras empresas'} de cada ano, encontraria a Americanas em ${hits} dos 12 anos. Por sorteio, seriam ${num(luck, 1)}. Em 2021, ano depois corrigido, ela era a ${last}ª de ${list[11].n}: ${last <= k ? 'entraria na lista' : 'ficaria fora da lista'}.`,
      `Someone checking ${k === 1 ? 'only the first firm' : 'the first ' + k + ' firms'} each year would find Americanas in ${hits} of the 12 years. By chance, it would be ${num(luck, 1)}. In 2021, the year later restated, it ranked ${last} of ${list[11].n}: ${last <= k ? 'it would be on the list' : 'it would be off the list'}.`)
      + (key === 'dd' ? t(' Mas o Dechow-Dichev de 2021 usa o caixa de 2022, conhecido só depois.', ' But the 2021 Dechow-Dichev uses 2022 cash flow, known only later.') : '');
  }
  function update() {
    const k = Number($('qu-top').value), from = shown.slice(), goal = places(key).map(p => p.rank), start = performance.now(); cancelAnimationFrame(frame); words(k);
    const step = now => { const q = calm ? 1 : Math.max(0, Math.min(1, (now - start) / 600)); shown = goal.map((g, i) => from[i] + (g - from[i]) * q); draw(shown, k); if (q < 1) frame = requestAnimationFrame(step); };
    step(start);
  }
  let auto = true, timer = 0, scene = 0;
  // Começa sozinho quando aparece na tela, espera quando sai e para de vez quando a pessoa mexe.
  function whenSeen(box, start, pause) {
    if (calm || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) start(); else pause(); }, { threshold: .6 }).observe(box);
  }
  const TOUR = ['jones', 'kothari', 'dd', 'debt'].flatMap(k => [1, 2, 3].map(n => [k, n, n === 3 ? 5200 : 1300]));
  const mark = () => $('qu-key').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.value === key));
  function pause() { clearTimeout(timer); timer = 0; $('qu-play').textContent = t('Assistir', 'Play'); $('qu-read').setAttribute('aria-live', 'polite'); }
  function stop() { auto = false; pause(); }
  function tick() { const [k, n, hold] = TOUR[scene]; scene = (scene + 1) % TOUR.length; key = k; $('qu-top').value = n; mark(); update(); timer = setTimeout(tick, hold); }
  function play() { if (timer) return; $('qu-play').textContent = t('Pausar', 'Pause'); $('qu-read').setAttribute('aria-live', 'off'); tick(); }
  $('qu-play').addEventListener('click', () => { if (timer) stop(); else play(); });
  whenSeen($('qu-chart'), () => { if (auto) play(); }, pause);
  $('qu-top').addEventListener('input', () => { stop(); update(); });
  $('qu-key').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { stop(); key = b.dataset.value; mark(); update(); }));
  update();
  let width = innerWidth; addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; draw(shown, Number($('qu-top').value)); } });
})();
