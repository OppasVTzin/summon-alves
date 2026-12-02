import { playerConfig } from "./character.config.js";

(function () {
  const config = playerConfig;
  const views = Array.from(document.querySelectorAll("[data-view]"));
  const navButtons = Array.from(document.querySelectorAll("[data-nav]"));
  const primaryNav = Array.from(document.querySelectorAll(".main-nav [data-nav]"));

  function showView(id) {
    const target = views.find((view) => view.dataset.view === id);
    if (!target) return;

    views.forEach((view) => {
      const active = view === target;
      view.hidden = !active;
      view.classList.toggle("is-visible", active);
    });

    primaryNav.forEach((button) => {
      const active = button.dataset.nav === id;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.nav));
  });

  primaryNav.forEach((button, index) => {
    button.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % primaryNav.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + primaryNav.length) % primaryNav.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = primaryNav.length - 1;
      else return;

      event.preventDefault();
      primaryNav[nextIndex].focus();
      showView(primaryNav[nextIndex].dataset.nav);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") showView("character");
  });

  document.querySelectorAll("[data-config]").forEach((element) => {
    const value = element.dataset.config === "class"
      ? config.className
      : element.dataset.config === "discord"
        ? config.discord.username
        : config[element.dataset.config];
    if (value) element.textContent = value;
  });

  const statusList = document.getElementById("status-list");
  config.status.forEach((entry, index) => {
    const row = document.createElement("div");
    row.className = "status-row";
    row.innerHTML = `<span class="status-number">0${index + 1}</span><span class="status-label"></span><strong class="status-value"></strong><svg aria-hidden="true"><use href="#icon-spark"></use></svg>`;
    row.querySelector(".status-label").textContent = entry.label;
    row.querySelector(".status-value").textContent = entry.value;
    statusList.appendChild(row);
  });

  const groupRoot = document.getElementById("inventory-groups");
  const itemIndex = document.getElementById("item-index");
  const itemCategory = document.getElementById("item-category");
  const itemTitle = document.getElementById("item-title");
  const itemDescription = document.getElementById("item-description");
  const itemArt = document.getElementById("item-art");
  let selectedItem = 0;
  const allItems = [];

  function selectItem(item, index, button) {
    document.querySelectorAll(".inventory-item").forEach((entry) => {
      const active = entry === button;
      entry.classList.toggle("is-selected", active);
      entry.setAttribute("aria-pressed", String(active));
    });
    itemCategory.textContent = item.category;
    itemTitle.textContent = item.name;
    itemDescription.textContent = item.detail;
    itemIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(allItems.length).padStart(2, "0")}`;
    itemArt.innerHTML = `<svg aria-hidden="true"><use href="#${item.icon}"></use></svg>`;
    selectedItem = index;
  }

  config.inventory.forEach((group, groupIndex) => {
    const section = document.createElement("section");
    section.className = "inventory-group";
    const heading = document.createElement("h2");
    heading.className = "inventory-group-title";
    heading.innerHTML = `<svg aria-hidden="true"><use href="#${group.icon}"></use></svg><span></span><small>0${groupIndex + 1}</small>`;
    heading.querySelector("span").textContent = group.category;
    section.appendChild(heading);

    const list = document.createElement("div");
    list.className = "inventory-item-list";
    group.items.forEach((item) => {
      const index = allItems.length;
      const entry = { ...item, category: group.category, icon: group.icon };
      allItems.push(entry);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "inventory-item";
      button.setAttribute("aria-pressed", "false");
      button.innerHTML = `<span class="item-glyph"><svg aria-hidden="true"><use href="#${group.icon}"></use></svg></span><span class="item-name"></span><svg class="item-chevron" aria-hidden="true"><use href="#icon-arrow"></use></svg>`;
      button.querySelector(".item-name").textContent = item.name;
      button.addEventListener("click", () => selectItem(entry, index, button));
      button.addEventListener("keydown", (event) => {
        const itemButtons = Array.from(list.querySelectorAll(".inventory-item"));
        let next;
        if (event.key === "ArrowDown") next = Math.min(itemButtons.indexOf(button) + 1, itemButtons.length - 1);
        else if (event.key === "ArrowUp") next = Math.max(itemButtons.indexOf(button) - 1, 0);
        else return;
        event.preventDefault();
        itemButtons[next].focus();
      });
      list.appendChild(button);
    });
    section.appendChild(list);
    groupRoot.appendChild(section);
  });

  const firstItem = groupRoot.querySelector(".inventory-item");
  if (firstItem && allItems.length) selectItem(allItems[0], selectedItem, firstItem);

  document.querySelectorAll("[data-quest]").forEach((quest) => {
    quest.addEventListener("click", () => {
      document.getElementById("contact-reason").value = quest.dataset.quest;
      showView("contact");
      document.getElementById("message-input").focus({ preventScroll: true });
      updatePreview();
    });
  });

  const reasonField = document.getElementById("contact-reason");
  const messageField = document.getElementById("message-input");
  const preview = document.getElementById("message-preview");
  const formStatus = document.getElementById("form-status");
  const discordLinks = [
    document.getElementById("discord-header-link"),
    document.getElementById("discord-contact-link")
  ];

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      return false;
    }
  }

  discordLinks.forEach((link) => {
    link.href = config.discord.url;
    link.addEventListener("click", async () => {
      showView("contact");
      const copied = await copyToClipboard(config.discord.username);
      formStatus.textContent = copied
        ? `Username ${config.discord.username} copiado. A mensagem preparada continua disponível nesta página.`
        : `Discord aberto. Username: ${config.discord.username} — copie-o pelo botão nesta página; sua mensagem preparada continua disponível.`;
      formStatus.classList.toggle("is-success", copied);
    });
  });

  document.getElementById("copy-username").addEventListener("click", async () => {
    const copied = await copyToClipboard(config.discord.username);
    formStatus.textContent = copied
      ? `Username ${config.discord.username} copiado.`
      : `Não foi possível copiar automaticamente. Selecione o username ${config.discord.username} acima e copie manualmente.`;
    formStatus.classList.toggle("is-success", copied);
  });

  function updatePreview() {
    const message = messageField.value.trim();
    preview.textContent = `Olá, Alves! Estou entrando em contato sobre: ${reasonField.value}.${message ? `\n\n${message}` : ""}`;
  }

  reasonField.addEventListener("change", updatePreview);
  messageField.addEventListener("input", updatePreview);
  updatePreview();

  document.getElementById("copy-message").addEventListener("click", async () => {
    const copied = await copyToClipboard(preview.textContent);
    if (copied) {
      formStatus.textContent = `Mensagem copiada. Abra o Discord, encontre ${config.discord.username} e envie quando quiser.`;
      formStatus.classList.add("is-success");
    } else {
      formStatus.textContent = "Não foi possível copiar automaticamente. Selecione e copie o texto do preview manualmente.";
      formStatus.classList.remove("is-success");
    }
  });
})();
