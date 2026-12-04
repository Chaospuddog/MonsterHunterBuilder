const gearSlotsButtons = document.querySelectorAll(".slots button");
const gearButtons = document.querySelectorAll(".singleTab button");

const gearMenu = document.querySelector(".gearMenu");
const gearMenuExitBtn = document.querySelector(".dialogExit");

const itemList = document.querySelector(".itemList");
const armorCardTemplate = document.querySelector("#armorCardTemplate");

// pobiera wskazane dane z api mhw-db.com
async function getData(data) {
  const cacheKey = `mhw_${data}`;
  const saved = localStorage.getItem(cacheKey);

  if (saved) {
    return JSON.parse(saved);
  }
  const url = `https://mhw-db.com/${data}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    localStorage.setItem(cacheKey, JSON.stringify(result));
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

//funkcja renderująca Karty
async function renderCards() {
  const fragment = document.createDocumentFragment();
  const armorData = await getData("armor");
  if (lastClickedClass === "armor") {
    armorData.forEach((armor) => {
      if (armor.type === lastClickedGearId) {
        fragment.appendChild(createArmorCard(armor));
      }
    });
    itemList.replaceChildren(fragment);
  } else {
    itemList.replaceChildren();
  }
}

//funkcja tworzaca pojedyńczą karte i dobijająca ją
function createArmorCard(armorData) {
  console.log(armorData);
  const clone = armorCardTemplate.content.cloneNode(true);
  clone.querySelector(".cardTop img").src =
    `./media/armor-icons/${armorData.type}-icon.png`;
  clone.querySelector(".armorTitle").textContent = armorData.name;
  const armorDecos = clone.querySelector(".armorDecos");
  armorData.slots.forEach((slot) => {
    const armorDeco = document.createElement("img");
    armorDeco.src = `./media/decos/${slot.rank}-0.png`;
    armorDecos.append(armorDeco);
  });
  clone.querySelector(".armorType").textContent =
    armorData.type.charAt(0).toUpperCase() + armorData.type.slice(1);
  clone.querySelector(".armorRarity").textContent =
    `Rarity ${armorData.rarity}`;
  clone.querySelector(".armorStatValue").textContent = Object.values(
    armorData.defense,
  ).join(" | ");
  Object.entries(armorData.resistances).forEach(([type, value]) => {
    clone.querySelector(`.${type}Res span`).textContent = value;
  });
  const skills = armorData.skills;
  console.log(skills);
  const skillTemplate = clone.querySelector(".armorSkill");
  clone.querySelector(".armorSkills").replaceChildren();
  skills.forEach((skill) => {
    const skillClone = skillTemplate.cloneNode(true);
    skillClone.querySelector(".armorSkillLevel").textContent = skill.level;
    skillClone.querySelector(".armorSkillName").textContent = skill.skillName;
    clone.querySelector(".armorSkills").append(skillClone);
  });
  return clone;
}

//testowo kazdy przycisk z filtrów generuje karte
gearSlotsButtons.forEach((button) => {});

// otwiera gearMenu przy wcisnieciu dowolnego przycisku gear
// i zapisuje jego CSS id i klase
// i uruchamia funkcje renderu kart
let lastClickedGearId;
let lastClickedClass;
gearButtons.forEach((button) => {
  button.addEventListener("click", () => {
    gearMenu.showModal();
    lastClickedGearId = button.id;
    lastClickedClass = button.className;
    renderCards();
  });
});

//zamyka gearMenu przyciskiem x
gearMenuExitBtn.addEventListener("click", () => {
  gearMenu.close();
});
