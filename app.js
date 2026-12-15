const modeDetails = {
  "push-expanded": {
    title: "Развернутый push",
    caption: "экран «Домой»",
  },
  "push-collapsed": {
    title: "Свернутый push",
    caption: "экран «Домой»",
  },
  "push-image-expanded": {
    title: "Push с изображением",
    caption: "экран «Домой»",
  },
  "push-image-collapsed": {
    title: "Push с миниатюрой",
    caption: "экран «Домой»",
  },
  "sms-collapsed": {
    title: "SMS-уведомление",
    caption: "экран блокировки",
  },
  "sms-messages": {
    title: "SMS в сообщениях",
    caption: "диалог в «Сообщениях»",
  },
};

const modeChannels = {
  "push-expanded": "push",
  "push-collapsed": "push",
  "push-image-expanded": "push",
  "push-image-collapsed": "push",
  "sms-collapsed": "sms",
  "sms-messages": "sms",
};
const defaultModes = {
  push: "push-expanded",
  sms: "sms-collapsed",
};
const activeModes = { ...defaultModes };
const device = document.querySelector("#device");
const formatOptions = document.querySelectorAll(".format-option");
const channelOptions = document.querySelectorAll(".channel-option");
const appField = document.querySelector("#app-field");
const pushSettings = document.querySelector("#push-settings");
const smsSettings = document.querySelector("#sms-settings");
const previewTitle = document.querySelector("#preview-title");
const captionMode = document.querySelector("#caption-mode");
const senderInput = document.querySelector("#sender-input");
const appInput = document.querySelector("#app-input");
const timeInput = document.querySelector("#time-input");
const clockInput = document.querySelector("#clock-input");
const messageInput = document.querySelector("#message-input");
const imageInput = document.querySelector("#image-input");
const imageName = document.querySelector("#image-name");
const uploadError = document.querySelector("#upload-error");
const logoInput = document.querySelector("#logo-input");
const logoName = document.querySelector("#logo-name");
const logoError = document.querySelector("#logo-error");
const expandedArt = document.querySelector(".expanded-art");
const thumbnailArt = document.querySelector(".thumbnail-art");
const characterCount = document.querySelector("#char-count");
const wallpaperOptions = document.querySelectorAll(".wallpaper-option");
const neutralColorOptions = document.querySelectorAll(".neutral-color");
const neutralColors = document.querySelector("#neutral-colors");
const historyMessageList = document.querySelector("#history-message-list");
const addHistoryMessageButton = document.querySelector("#add-history-message");
const historyEnabled = document.querySelector("#history-enabled");
const previousMessages = document.querySelector("#previous-messages");
const conversation = document.querySelector(".conversation");
const downloadButton = document.querySelector("#download-button");
const downloadError = document.querySelector("#download-error");
const historyMessages = [
  "Ваш код подтверждения: 9517",
  "Ваш код подтверждения: 4014",
  "Ваш код подтверждения: 0336",
  "Ваша любимая газировка со скидкой! До 23.12 активируйте в персональных акциях: x5l.ru/vulye",
];
const neutralColorNames = {
  graphite: "графитовый",
  blue: "синий",
  forest: "зеленый",
  plum: "сливовый",
  warm: "теплый коричневый",
};
const boundValues = {
  sender: document.querySelectorAll('[data-bind="sender"]'),
  message: document.querySelectorAll('[data-bind="message"]'),
};
const imageObjectUrls = new Map();

const sampleArtwork = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="510" viewBox="0 0 1000 510">
    <defs>
      <linearGradient id="bg" x2="0" y2="1">
        <stop stop-color="#f8d783"/>
        <stop offset="1" stop-color="#eeb953"/>
      </linearGradient>
      <linearGradient id="cheese" x2=".8" y2="1">
        <stop stop-color="#ffe89a"/>
        <stop offset="1" stop-color="#e6a936"/>
      </linearGradient>
      <linearGradient id="board" x2="0" y2="1">
        <stop stop-color="#b9783f"/>
        <stop offset="1" stop-color="#714326"/>
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feGaussianBlur stdDeviation="13"/>
      </filter>
    </defs>
    <rect width="1000" height="510" fill="url(#bg)"/>
    <circle cx="170" cy="105" r="115" fill="#fff1ba" opacity=".3"/>
    <circle cx="840" cy="95" r="155" fill="#fff1c8" opacity=".25"/>
    <ellipse cx="505" cy="404" rx="430" ry="64" fill="#754922" opacity=".3" filter="url(#shadow)"/>
    <path d="M37 361 Q161 286 319 324 Q507 265 685 323 Q865 267 966 345 L976 510H25Z" fill="url(#board)"/>
    <path d="M35 380 Q223 319 402 361 Q655 304 964 369" fill="none" stroke="#d69c5c" stroke-width="13" opacity=".72"/>
    <path d="M179 347L241 96Q248 70 274 82L478 171L465 343Z" fill="url(#cheese)" stroke="#dca53b" stroke-width="8"/>
    <path d="M256 126L427 198L418 322L210 327Z" fill="#ffd968" opacity=".52"/>
    <g fill="#dba63e" opacity=".72">
      <ellipse cx="286" cy="146" rx="24" ry="19"/><ellipse cx="369" cy="205" rx="17" ry="13"/>
      <ellipse cx="269" cy="255" rx="14" ry="11"/><ellipse cx="405" cy="282" rx="21" ry="16"/>
    </g>
    <path d="M460 342L533 132Q545 103 567 118L744 225L697 349Z" fill="#f3edcf" stroke="#d2c49b" stroke-width="8"/>
    <path d="M537 161L690 246L665 318L484 328Z" fill="#d5cdaf"/>
    <g fill="#b5ac8e">
      <circle cx="574" cy="196" r="13"/><circle cx="641" cy="255" r="10"/><circle cx="545" cy="287" r="12"/><circle cx="690" cy="300" r="8"/>
    </g>
    <path d="M378 340Q400 252 489 255Q560 259 563 349Z" fill="#fff4dd" stroke="#dfcfac" stroke-width="8"/>
    <path d="M399 315Q446 275 535 302L554 350H386Z" fill="#f7e5c4"/>
    <g fill="#d9a24f">
      <path d="M101 377l89-92 82 100-77 57z"/><path d="M228 391l74-99 72 92-58 58z"/>
      <path d="M86 383l44 79 72-21-83-73z"/>
    </g>
    <g fill="#7cac42">
      <circle cx="568" cy="93" r="30"/><circle cx="612" cy="81" r="28"/><circle cx="650" cy="104" r="31"/>
      <circle cx="697" cy="82" r="27"/><circle cx="733" cy="104" r="29"/><circle cx="600" cy="124" r="28"/>
    </g>
    <g fill="#9ac052">
      <circle cx="579" cy="86" r="9"/><circle cx="624" cy="76" r="8"/><circle cx="660" cy="98" r="9"/>
      <circle cx="705" cy="75" r="8"/><circle cx="741" cy="98" r="8"/>
    </g>
    <path d="M787 315Q812 225 892 241Q958 257 965 347L933 380 832 371Z" fill="#8d5544"/>
    <path d="M820 311Q840 260 883 271Q922 281 934 332L914 352 843 345Z" fill="#f6c575"/>
    <path d="M832 316Q853 282 881 289Q906 295 917 326L901 336 850 332Z" fill="#d95345"/>
    <g fill="#b48352">
      <ellipse cx="373" cy="440" rx="39" ry="19" transform="rotate(-24 373 440)"/>
      <ellipse cx="353" cy="431" rx="17" ry="12" transform="rotate(-24 353 431)"/>
      <ellipse cx="643" cy="404" rx="39" ry="19" transform="rotate(19 643 404)"/>
      <ellipse cx="660" cy="397" rx="17" ry="12" transform="rotate(19 660 397)"/>
    </g>
    <g fill="#f4e3b2">
      <circle cx="317" cy="383" r="5"/><circle cx="332" cy="391" r="4"/><circle cx="465" cy="374" r="5"/>
      <circle cx="727" cy="367" r="4"/><circle cx="757" cy="378" r="5"/><circle cx="584" cy="382" r="4"/>
    </g>
  </svg>
`)}`;

function updateBoundText(selector, value) {
  for (const element of selector) {
    element.textContent = value;
  }
}

function updateCaption() {
  const appName = modeChannels[device.dataset.mode] === "push"
    ? ` · ${appInput.value.trim() || "Приложение"}`
    : "";
  const wallpaper = device.dataset.wallpaper === "neutral" && device.dataset.mode !== "sms-messages"
    ? ` · нейтральный фон · ${neutralColorNames[device.dataset.neutralColor]}`
    : "";
  captionMode.textContent = `${modeDetails[device.dataset.mode].caption}${appName}${wallpaper}`;
}

function updateAppName() {
  const appName = appInput.value.trim() || "Приложение";
  updateCaption();
  document.querySelector("#push-avatar").setAttribute("aria-label", appName);
  document.querySelector("#push-notification").setAttribute("aria-label", `Уведомление приложения «${appName}»`);
}

function scrollConversationToBottom() {
  conversation.scrollTop = conversation.scrollHeight;
}

function renderHistoryEditor() {
  historyMessageList.replaceChildren();

  historyMessages.forEach((message, index) => {
    const messageId = `history-message-${index}`;
    const card = document.createElement("div");
    card.className = "history-message-card";

    const label = document.createElement("label");
    label.className = "history-message-entry";
    label.htmlFor = messageId;

    const title = document.createElement("span");
    title.textContent = `Сообщение ${index + 1}`;

    const textarea = document.createElement("textarea");
    textarea.id = messageId;
    textarea.rows = 2;
    textarea.maxLength = 280;
    textarea.placeholder = "Введите текст сообщения";
    textarea.value = message;
    textarea.addEventListener("input", () => {
      historyMessages[index] = textarea.value;
      renderPreviousMessages();
    });

    const removeButton = document.createElement("button");
    removeButton.className = "remove-history-message";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Удалить сообщение ${index + 1}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => {
      historyMessages.splice(index, 1);
      renderHistoryEditor();
      renderPreviousMessages();
    });

    label.append(title, textarea);
    card.append(label, removeButton);
    historyMessageList.append(card);
  });
}

function renderPreviousMessages() {
  const messages = historyMessages
    .map((message) => message.trim())
    .filter(Boolean);

  previousMessages.replaceChildren();
  for (const message of messages) {
    const bubble = document.createElement("div");
    bubble.className = "message-bubble incoming previous-message";
    bubble.textContent = message;
    previousMessages.append(bubble);
  }
  previousMessages.hidden = !historyEnabled.checked || messages.length === 0;
  requestAnimationFrame(scrollConversationToBottom);
}

function updateMode(mode) {
  if (!Object.hasOwn(modeDetails, mode)) {
    return;
  }

  const channel = modeChannels[mode];
  activeModes[channel] = mode;
  device.dataset.channel = channel;
  device.dataset.mode = mode;
  updateChannelControls(channel);
  previewTitle.textContent = modeDetails[mode].title;
  updateCaption();

  for (const option of formatOptions) {
    const active = option.dataset.mode === mode;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-pressed", String(active));
  }
  updateNeutralColorsVisibility();
  requestAnimationFrame(scrollConversationToBottom);
}

function updateChannelControls(channel) {
  for (const option of channelOptions) {
    const active = option.dataset.channel === channel;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-pressed", String(active));
  }

  for (const option of formatOptions) {
    option.hidden = option.dataset.channel !== channel;
  }

  const isPush = channel === "push";
  appField.hidden = !isPush;
  pushSettings.hidden = !isPush;
  smsSettings.hidden = isPush;
}

function updateChannel(channel) {
  if (!Object.hasOwn(defaultModes, channel)) {
    return;
  }

  updateMode(activeModes[channel]);
}

function updateWallpaper(wallpaper) {
  if (!["home", "neutral"].includes(wallpaper)) {
    return;
  }

  device.dataset.wallpaper = wallpaper;
  for (const option of wallpaperOptions) {
    const active = option.dataset.wallpaper === wallpaper;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-pressed", String(active));
  }
  updateNeutralColorsVisibility();
  updateCaption();
}

function updateNeutralColor(color) {
  if (!Object.hasOwn(neutralColorNames, color)) {
    return;
  }

  device.dataset.neutralColor = color;
  for (const option of neutralColorOptions) {
    const active = option.dataset.neutralColor === color;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-pressed", String(active));
  }
  updateCaption();
}

function updateNeutralColorsVisibility() {
  neutralColors.hidden = device.dataset.wallpaper !== "neutral" || device.dataset.mode === "sms-messages";
}

for (const option of formatOptions) {
  option.addEventListener("click", () => updateMode(option.dataset.mode));
}

for (const option of channelOptions) {
  option.addEventListener("click", () => updateChannel(option.dataset.channel));
}

for (const option of wallpaperOptions) {
  option.addEventListener("click", () => updateWallpaper(option.dataset.wallpaper));
}

for (const option of neutralColorOptions) {
  option.addEventListener("click", () => updateNeutralColor(option.dataset.neutralColor));
}

senderInput.addEventListener("input", () => {
  updateBoundText(boundValues.sender, senderInput.value || "Отправитель");
});

appInput.addEventListener("input", updateAppName);

timeInput.addEventListener("input", () => {
  document.querySelectorAll('[data-bind="time"]').forEach((element) => {
    element.textContent = timeInput.value || "сейчас";
  });
});

clockInput.addEventListener("input", () => {
  document.querySelector("#clock-preview").textContent = clockInput.value || "--:--";
  document.querySelector("#messages-clock").textContent = clockInput.value || "--:--";
  document.querySelector("#sms-time").textContent = clockInput.value || "--:--";
});

messageInput.addEventListener("input", () => {
  updateBoundText(boundValues.message, messageInput.value || "Текст сообщения");
  characterCount.textContent = String(messageInput.value.length);
  requestAnimationFrame(scrollConversationToBottom);
});

function bindImageUpload(input, errorElement, nameElement, images, key) {
  input.addEventListener("change", () => {
    errorElement.hidden = true;
    errorElement.textContent = "";

    const file = input.files?.[0];
    if (!file) {
      return;
    }

    const supportedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!supportedTypes.includes(file.type)) {
      errorElement.textContent = "Выберите изображение в формате PNG, JPG, WebP или GIF.";
      errorElement.hidden = false;
      input.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      errorElement.textContent = "Размер изображения не должен превышать 10 МБ.";
      errorElement.hidden = false;
      input.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    const previousUrl = imageObjectUrls.get(key);
    if (previousUrl) {
      URL.revokeObjectURL(previousUrl);
    }
    imageObjectUrls.set(key, imageUrl);
    for (const image of images) {
      image.src = imageUrl;
    }
    if (key === "logo") {
      document.querySelector("#push-avatar").classList.add("has-logo");
    }
    nameElement.textContent = file.name;
    input.value = "";
  });
}

addHistoryMessageButton.addEventListener("click", () => {
  historyMessages.push("");
  renderHistoryEditor();
  renderPreviousMessages();
  historyMessageList.lastElementChild?.querySelector("textarea").focus();
});
historyEnabled.addEventListener("change", renderPreviousMessages);

async function renderDevicePng() {
  const canvas = await window.html2canvas(device, {
    backgroundColor: null,
    logging: false,
    scale: 2,
  });
  const png = await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Браузер не смог подготовить PNG-файл."));
      }
    }, "image/png");
  });
  return { blob: png, width: canvas.width, height: canvas.height };
}

downloadButton.addEventListener("click", async () => {
  downloadButton.disabled = true;
  downloadError.hidden = true;
  downloadError.textContent = "";

  try {
    const { blob } = await renderDevicePng();
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "push-sms-mockup.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  } catch (error) {
    downloadError.textContent = `Не удалось скачать PNG: ${error.message}`;
    downloadError.hidden = false;
  } finally {
    downloadButton.disabled = false;
  }
});

expandedArt.src = sampleArtwork;
thumbnailArt.src = sampleArtwork;
characterCount.textContent = String(messageInput.value.length);
bindImageUpload(imageInput, uploadError, imageName, [expandedArt, thumbnailArt], "art");
bindImageUpload(logoInput, logoError, logoName, [document.querySelector(".push-logo")], "logo");
renderHistoryEditor();
renderPreviousMessages();
updateMode("push-expanded");
updateAppName();
