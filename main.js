(() => {
  const releaseUrl = "https://api.github.com/repos/Pinc3ng/roomzero-download/releases/latest";
  const mapNames = ["Night Shift", "Cold Storage", "Paper Trail", "Meltdown", "Blackout", "Sewer Line", "Radio Tower", "Hospital Wing", "Mine Shaft", "Archive Vault"];
  const entityFiles = ["zombie", "nurse", "butcher", "crawler", "kuyang", "pocong"];
  const entityNames = ["The Hollow", "The Nurse", "The Butcher", "The Crawler", "The Severed", "The Revenant"];
  const entityTags = ["Subject 0", "Hospital Wing", "Cold Storage", "Sewer Line", "Archive Vault", "Mine Shaft"];

  const languages = {
    id: {
      locale: "id-ID", title: "ROOMZERO — Survival Horror Psikologis",
      description: "Keluar dari Kessler Deep Research Annex. Survival horror psikologis untuk Windows, Android, dan iOS.",
      skip: "Lewati ke konten", nav: "Navigasi utama", language: "Pilih bahasa", navGame: "Game", navMaps: "Lokasi", navEntities: "Entitas", navDownload: "Unduh",
      genre: "Survival horror psikologis", heroLine: "Sesuatu masih hidup di bawah sana.",
      heroDetail: "Kessler Deep Research Annex sudah ditutup. Di balik pintu yang terkunci, Subject 0 masih memburu siapa pun yang masuk.",
      navStory: "Cerita",
      storyFile: "Arsip Kessler",
      storyTitle: "Berkas Room Zero",
      reactorAlt: "Reaktor Kessler menyala di ruangan gelap",
      reactorCaption: "Reaktor Kessler",
      fireTitle: "Malam kebakaran",
      fireText: "Sebelas tahun lalu, kebakaran menewaskan sembilan petugas jaga di Kessler Deep Research Annex. Itulah yang tertulis di laporan. Nama ruangan yang mereka jaga, Room Zero, tidak pernah disebut.",
      experimentTitle: "Suara dari pengeras suara",
      experimentText: "Para peneliti mencoba menyalin pikiran manusia ke jaringan fasilitas. Suatu malam, Subject 0 mengigau. Keesokan paginya, pengeras suara mengulang kata-katanya dengan suara yang sama. Permintaan untuk menghentikan eksperimen ditolak.",
      signalTitle: "Sinyal kedua",
      signalText: "Fasilitas disegel. Reaktornya tetap hangat. Kini suar darurat menyala lagi, dan seseorang yang mengaku sebagai VECTOR mengirim teknisi untuk mengambil tiga modul data. Dari radio, suara yang seharusnya sudah lama diam mulai menjawab.",
      observationRoom: "Ruang observasi", gameplay: "Cuplikan gameplay", hospitalShot: "Koridor Hospital Wing terlihat dari sudut pandang pemain",
      heroDownload: "Unduh gratis", heroExplore: "Kenali gamenya", gameTitle: "Keluar dari Kessler.",
      gameBody: "Susuri fasilitas yang ditinggalkan, baca dokumen temuanmu, dan pecahkan teka-teki untuk membuka jalan keluar. Tata ruang dan kode pintu bisa berubah di setiap permainan.",
      firstPerson: "Sudut pandang orang pertama", coop: "Solo atau co-op hingga 3 pemain",
      mapsTitle: "Lokasi", mapCount: "10 map", mapSelection: "Pilih lokasi", entitiesTitle: "Mereka yang memburu", entitySelection: "Pilih entitas",
      downloadTitle: "Unduh ROOMZERO", latest: "Rilis terbaru",
      windowsNote: "File EXE yang bisa langsung dijalankan.", androidNote: "Unduh APK dan buka filenya di perangkat Android.", iosNote: "IPA tanpa tanda tangan untuk dipasang lewat AltStore atau Sideloadly.",
      windowsAction: "Unduh EXE", androidAction: "Unduh APK", iosAction: "Unduh IPA",
      shareTitle: "Buka di ponsel", qrAlt: "Kode QR ke situs ROOMZERO", saveQr: "Simpan QR", copy: "Salin tautan", copied: "Tautan tersalin", manualCopy: "Salin alamat ini", releases: "Riwayat rilis",
      maps: [
        "Mulai dari pintu masuk dan cari jalan ke ruang inti fasilitas.",
        "Kumpulkan sampel di gudang pendingin dan nyalakan lift barang.",
        "Telusuri arsip dan meja-meja kantor untuk menyusun kode direktur.",
        "Pulihkan aliran pendingin sebelum hitung mundur habis.",
        "Pulihkan daya dan cari suplai udara di sayap yang padam.",
        "Surutkan air di saluran dan temukan jalan menuju pintu keluar.",
        "Sambungkan pemancar dan kirim panggilan darurat dari menara.",
        "Baca catatan pasien dan cari cara keluar dari bangsal.",
        "Pasang bahan peledak di titik yang ditandai. The Revenant berkeliaran di terowongan.",
        "Baca rekaman arsip untuk membuka pintu brankas. Dengarkan jeritan The Severed."
      ],
      entities: [
        "Ia melihat cahaya sentermu dan mendengar langkah larimu. Berjongkoklah dalam gelap untuk bersembunyi.",
        "Ia berhenti saat kamu melihatnya. Begitu kamu berpaling, ia bergerak lagi.",
        "Langkahnya berat. Pintu yang terkunci pun bisa ia dobrak.",
        "Ia buta dan memburu lewat suara. Berjalanlah pelan.",
        "Kepala melayang dari cerita rakyat Indonesia. Dengarkan jeritannya di Archive Vault.",
        "Sosok berkafan dari cerita rakyat Indonesia. Tiap lompatannya menggema di Mine Shaft."
      ]
    },
    en: {
      locale: "en-US", title: "ROOMZERO — Psychological Survival Horror",
      description: "Escape the Kessler Deep Research Annex. Psychological survival horror for Windows, Android, and iOS.",
      skip: "Skip to content", nav: "Main navigation", language: "Choose language", navGame: "Game", navMaps: "Locations", navEntities: "Entities", navDownload: "Download",
      genre: "Psychological survival horror", heroLine: "Something is still alive down there.",
      heroDetail: "The Kessler Deep Research Annex was sealed off. Behind locked doors, Subject 0 still hunts whoever comes inside.",
      navStory: "Story",
      storyFile: "Kessler Archive",
      storyTitle: "The Room Zero File",
      reactorAlt: "The Kessler reactor glowing in a dark chamber",
      reactorCaption: "Kessler Reactor",
      fireTitle: "The night of the fire",
      fireText: "Eleven years ago, a fire killed nine night-shift guards at the Kessler Deep Research Annex. That's what the report says. It never names the room they were guarding. Room Zero.",
      experimentTitle: "The voice on the speakers",
      experimentText: "The researchers tried to copy a human mind into the facility's network. One night, Subject 0 spoke in her sleep. The next morning, the speakers repeated her words in the same voice. A request to stop the experiment was denied.",
      signalTitle: "The second signal",
      signalText: "The facility was sealed, but the reactor stayed warm. Now the emergency beacon is back on, and someone calling themselves VECTOR has sent a technician to recover three data modules. On the radio, a voice that should have gone quiet years ago answers back.",
      observationRoom: "Observation room", gameplay: "Gameplay screenshot", hospitalShot: "Hospital Wing corridor viewed from the player’s perspective",
      heroDownload: "Download free", heroExplore: "Explore the game", gameTitle: "Escape Kessler.",
      gameBody: "Search the abandoned facility, piece together what happened, and solve puzzles to open a way out. Room layouts and door codes can change from one run to the next.",
      firstPerson: "First-person survival", coop: "Solo or up to 3 players in co-op",
      mapsTitle: "Locations", mapCount: "10 maps", mapSelection: "Choose a location", entitiesTitle: "What hunts you", entitySelection: "Choose an entity",
      downloadTitle: "Download ROOMZERO", latest: "Latest release",
      windowsNote: "A standalone Windows executable.", androidNote: "Download the APK and open it on your Android device.", iosNote: "Unsigned IPA for sideloading with AltStore or Sideloadly.",
      windowsAction: "Download EXE", androidAction: "Download APK", iosAction: "Download IPA",
      shareTitle: "Open on your phone", qrAlt: "QR code for the ROOMZERO website", saveQr: "Save QR", copy: "Copy link", copied: "Link copied", manualCopy: "Copy this address", releases: "Release history",
      maps: [
        "Start at the entrance and work your way to the heart of the facility.",
        "Recover samples from cold storage and get the freight lift running.",
        "Search the archives and office desks for the director’s code.",
        "Restore the flow of coolant before the countdown ends.",
        "Restore power and find a supply of air in the darkened wing.",
        "Drain the flooded passages and find a route to the exit.",
        "Bring the transmitter online and send a distress call from the tower.",
        "Read the patient records and find a way out of the ward.",
        "Set charges at the marked points while The Revenant patrols the tunnels.",
        "Study the archive recordings and listen for The Severed as you piece together the vault’s clues."
      ],
      entities: [
        "It sees your flashlight and hears you run. Crouch in the dark to stay hidden.",
        "She stops while you watch her. Look away and she starts moving again.",
        "Every step is heavy. Even a locked door won’t hold him for long.",
        "It is blind and hunts by sound. Walk quietly.",
        "A floating head from Indonesian folklore. Listen for its wail in Archive Vault.",
        "A shrouded figure from Indonesian folklore. Each hop echoes through Mine Shaft."
      ]
    },
    "zh-Hans": {
      locale: "zh-CN", title: "ROOMZERO — 心理生存恐怖游戏",
      description: "逃离凯斯勒地下研究设施。适用于 Windows、Android 和 iOS 的心理生存恐怖游戏。",
      skip: "跳到正文", nav: "主导航", language: "选择语言", navGame: "游戏介绍", navMaps: "地点", navEntities: "怪物", navDownload: "下载",
      genre: "心理生存恐怖", heroLine: "地下还有东西活着。",
      heroDetail: "凯斯勒地下研究设施早已封闭。锁住的门后，零号实验体仍在猎杀每一个闯入者。",
      navStory: "故事",
      storyFile: "凯斯勒档案",
      storyTitle: "零号房间档案",
      reactorAlt: "凯斯勒反应堆在昏暗的舱室里发光",
      reactorCaption: "凯斯勒反应堆",
      fireTitle: "失火之夜",
      fireText: "十一年前，凯斯勒地下研究设施发生火灾，九名夜班警卫丧生。报告是这么写的，却从未提及他们奉命看守的地方——零号房间。",
      experimentTitle: "扬声器里的声音",
      experimentText: "研究人员试图把人的意识复制到设施的控制网络里。某个夜晚，零号实验体说了梦话。第二天一早，扬声器用同一个声音重复了她的话。停止实验的请求被拒绝了。",
      signalTitle: "第二道信号",
      signalText: "研究设施被封闭，反应堆却一直温热。如今紧急信标再次亮起，一个自称 VECTOR 的人派来一名技术员，要求取回三个数据模块。无线电里，一个早该沉寂的声音突然有了回应。",
      observationRoom: "观察室", gameplay: "游戏实机截图", hospitalShot: "从玩家视角看到的医院病区走廊",
      heroDownload: "免费下载", heroExplore: "了解游戏", gameTitle: "逃离凯斯勒。",
      gameBody: "探索废弃的研究设施，从散落的文件中拼凑真相，破解谜题，打开逃生通道。房间布局和门锁密码可能随每次游玩而改变。",
      firstPerson: "第一人称生存体验", coop: "单人游玩或最多三人合作",
      mapsTitle: "地点", mapCount: "10 张地图", mapSelection: "选择地点", entitiesTitle: "追猎者", entitySelection: "选择怪物",
      downloadTitle: "下载 ROOMZERO", latest: "最新版本",
      windowsNote: "独立的 Windows 可执行文件。", androidNote: "下载 APK 后，在 Android 设备上打开安装。", iosNote: "未签名的 IPA，可通过 AltStore 或 Sideloadly 侧载。",
      windowsAction: "下载 EXE", androidAction: "下载 APK", iosAction: "下载 IPA",
      shareTitle: "在手机上打开", qrAlt: "ROOMZERO 网站二维码", saveQr: "保存二维码", copy: "复制链接", copied: "链接已复制", manualCopy: "请复制此地址", releases: "发行记录",
      mapNames: ["夜班", "冷藏库", "档案追踪", "熔毁", "停电区", "下水道", "无线电塔", "医院病区", "矿井", "档案库"],
      entityNames: ["空壳", "护士", "屠夫", "爬行者", "The Severed", "The Revenant"], labels: ["零号实验体", "医院病区", "冷藏库", "下水道", "档案库", "矿井"],
      maps: [
        "从入口出发，深入研究设施的核心区域。", "在冷藏库里收集样本，并启动货梯。", "搜索档案室和办公桌，找出主管设置的密码。",
        "在倒计时结束前恢复冷却液循环。", "恢复供电，在一片漆黑的区域里寻找氧气。", "排出积水，找到通往出口的路。",
        "恢复发射机运转，从塔上发出求救信号。", "查阅病历，寻找离开病区的方法。", "在标记处布置炸药。The Revenant 正在隧道中巡游。", "查看档案录像，拼凑打开档案库的线索，并留意 The Severed 的哀嚎。"
      ],
      entities: [
        "它能看见手电筒的光，也能听见你奔跑。蹲在暗处躲避它。", "你盯着她时，她会停下。一旦移开视线，她就会继续前进。",
        "它的脚步沉重，锁住的门也挡不了它多久。", "它看不见，只能循声追猎。放轻脚步。", "源自印度尼西亚民间传说的漂浮头颅。留意它在档案库发出的哀嚎。", "源自印度尼西亚民间传说的裹尸布身影。它每次跳跃落地的响声都在矿井里回荡。"
      ]
    }
  };

  const el = (id) => document.getElementById(id);
  const languageSelect = el("language");
  const mapImage = el("map-image");
  const entityImage = el("entity-image");
  const fileLabels = [...document.querySelectorAll("[data-file]")];
  const fileSizes = new Map();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let language = "id";
  let mapIndex = 0;
  let entityIndex = 0;
  let timestamp = null;

  function addChoice(parent, css, index, wrapper, select) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = css;
    const label = document.createElement("span");
    button.append(label);
    button.addEventListener("click", () => select(index));
    if (wrapper) {
      const row = document.createElement(wrapper);
      row.append(button);
      parent.append(row);
    } else {
      parent.append(button);
    }
    return { button, label };
  }

  const mapChoices = mapNames.map((_, i) => addChoice(el("map-list"), "map-button", i, "li", (next) => {
    mapIndex = next;
    showMap();
  }));
  const entityChoices = entityNames.map((_, i) => addChoice(el("entity-list"), "entity-button", i, null, (next) => {
    entityIndex = next;
    showEntity();
  }));

  async function showPicture(image, picture, alt) {
    image.dataset.requested = picture;
    image.dataset.caption = alt;
    if (image.getAttribute("src") === picture) {
      image.alt = alt;
      return;
    }
    const next = new Image();
    next.src = picture;
    try { await next.decode(); }
    catch { return; }
    if (image.dataset.requested !== picture || image.getAttribute("src") === picture) return;
    image.src = picture;
    image.alt = image.dataset.caption;
    if (!reducedMotion.matches) {
      for (const animation of image.getAnimations()) animation.cancel();
      image.animate([{ opacity: 0.76 }, { opacity: 1 }], { duration: 170, easing: "ease-out" });
    }
  }

  function showMap() {
    const text = languages[language];
    const names = text.mapNames ?? mapNames;
    const picture = `assets/maps/map_${mapIndex}.jpg`;
    showPicture(mapImage, picture, names[mapIndex]);
    el("map-name").textContent = names[mapIndex];
    el("map-description").textContent = text.maps[mapIndex];
    mapChoices.forEach(({ button, label }, i) => {
      button.setAttribute("aria-pressed", String(i === mapIndex));
      label.textContent = names[i];
    });
  }

  function showEntity() {
    const text = languages[language];
    const names = text.entityNames ?? entityNames;
    const picture = `assets/creatures/${entityFiles[entityIndex]}.webp`;
    showPicture(entityImage, picture, names[entityIndex]);
    el("entity-tag").textContent = (text.labels ?? entityTags)[entityIndex];
    el("entity-name").textContent = names[entityIndex];
    el("entity-description").textContent = text.entities[entityIndex];
    entityChoices.forEach(({ button, label }, i) => {
      button.setAttribute("aria-pressed", String(i === entityIndex));
      label.textContent = names[i];
    });
  }

  function showRelease() {
    if (!timestamp) return;
    const { locale, latest } = languages[language];
    const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(timestamp);
    const size = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
    el("release-date").textContent = `${latest} · ${date}`;
    for (const node of fileLabels) {
      const bytes = fileSizes.get(node.dataset.file);
      if (Number.isFinite(bytes)) node.textContent = `${size.format(bytes / 1_000_000)} MB`;
    }
  }

  function normalize(value) {
    const code = value?.toLowerCase().split("-")[0];
    return { id: "id", en: "en", zh: "zh-Hans" }[code];
  }

  function storedLanguage() {
    try { return localStorage.getItem("roomzero-site-language"); }
    catch { return null; }
  }

  function applyLanguage(next) {
    language = next;
    const text = languages[language];
    document.documentElement.lang = language;
    document.title = text.title;
    document.querySelector('meta[name="description"]').content = text.description;
    languageSelect.value = language;
    for (const node of document.querySelectorAll("[data-text]")) node.textContent = text[node.dataset.text];
    for (const node of document.querySelectorAll("[data-label]")) node.setAttribute("aria-label", text[node.dataset.label]);
    for (const node of document.querySelectorAll("[data-alt]")) node.alt = text[node.dataset.alt];
    if (language === "zh-Hans" && !el("mandarin-font")) {
      const font = document.createElement("link");
      font.id = "mandarin-font";
      font.rel = "stylesheet";
      font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600;700&display=swap";
      document.head.append(font);
    }
    el("copy-status").textContent = "";
    showMap();
    showEntity();
    showRelease();
  }

  const address = new URL(location.href);
  applyLanguage(normalize(address.searchParams.get("lang")) ?? normalize(storedLanguage()) ?? normalize(navigator.language) ?? "id");
  languageSelect.addEventListener("change", () => {
    const next = languageSelect.value;
    applyLanguage(next);
    try { localStorage.setItem("roomzero-site-language", next); }
    catch { /* The selector still works when storage is unavailable. */ }
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
  });

  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const platform = /android/i.test(ua) ? "android" : ios ? "ios" : /windows/i.test(ua) ? "windows" : null;
  if (platform) {
    const card = document.querySelector(`[data-platform="${platform}"]`);
    card.classList.add("for-device");
  }

  fetch(releaseUrl).then(async (response) => {
    if (!response.ok) return;
    const release = await response.json();
    const timestamps = [];
    for (const label of fileLabels) {
      const asset = (release.assets ?? []).find(({ name }) => name === label.dataset.file);
      if (!asset) continue;
      fileSizes.set(asset.name, asset.size);
      timestamps.push(Date.parse(asset.updated_at));
    }
    const latest = Math.max(...timestamps.filter(Number.isFinite));
    if (Number.isFinite(latest)) timestamp = new Date(latest);
    showRelease();
  }).catch(() => { /* The download links work without release metadata. */ });

  const story = el("cerita");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      story.classList.add("story-in-view");
      observer.disconnect();
    }, { rootMargin: "0px 0px -15% 0px" });
    observer.observe(story);
  }

  const copy = el("copy");
  let resetCopy;
  copy.addEventListener("click", async () => {
    const url = new URL(location.href);
    url.pathname = url.pathname.replace(/index\.html$/, "");
    url.hash = "";
    const status = el("copy-status");
    clearTimeout(resetCopy);
    try {
      await navigator.clipboard.writeText(url.href);
      copy.textContent = languages[language].copied;
      status.classList.add("sr-only");
      status.textContent = copy.textContent;
      resetCopy = setTimeout(() => { copy.textContent = languages[language].copy; }, 1600);
    } catch {
      status.classList.remove("sr-only");
      status.textContent = `${languages[language].manualCopy} ${url.href}`;
    }
  });
})();
