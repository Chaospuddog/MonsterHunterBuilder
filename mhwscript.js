const gearBtns = document.querySelectorAll(".singleTab button");
const gearMenu = document.querySelector("dialog");

async function openSelection() {
  const cachedArmors = localStorage.getItem("mhwArmors");
  if (cachedArmors) {
    createArmorTab(JSON.parse(cachedArmors));
    return;
  }
  const mhwArmors = await getmhwArmors();
  if (!mhwArmors) return;

  localStorage.setItem("mhwArmors", JSON.stringify(mhwArmors));
  createArmorTab(mhwArmors);
}

function createArmorTab(armors) {
  gearMenu.querySelector(".gearMenuWrapper")?.remove();
  const gearMenuWrapper = createElement("div", "gearMenuWrapper");
  const fragment = document.createDocumentFragment();
  armors.forEach((armor) => {
    if (armor.type == lastClicked) {
      const armorSkills = document.createElement("div");
      armorSkills.classList.add("armorStat");
      armor.skills.forEach((skill) => {
        const skillLevel = createElement("span", "armorStatFraction");
        skillLevel.textContent = skill.level;

        const skillName = createElement("span", "armorStatValue");
        skillName.textContent = skill.skillName;
        armorSkills.append(skillLevel, skillName);
      });

      const armorSkillsWrapper = createElement("div", "armorSkills");
      armorSkillsWrapper.append(armorSkills);

      const armorResistances = Object.values(armor.resistances);
      const armorResStats = armorResistances.map((res) => {
        const armorResStat = createElement("div", "armorStat");

        const armorResIcon = createElement("img", "armorStatIcon");
        armorResIcon.src = "./media/arms-icon.png";

        const armorResValue = createElement("span", "armorStatValue");
        armorResValue.textContent = `${res}`;

        armorResStat.append(armorResIcon, armorResValue);
        return armorResStat;
      });

      const armorDefenseValue = createElement("span", "armorStatValue");
      armorDefenseValue.textContent = `${armor.defense.augmented} | ${armor.defense.base} | ${armor.defense.max}`;

      const armorDefenseIcon = createElement("img", "armorStatIcon");
      armorDefenseIcon.src = "./media/arms-icon.png";

      const armorDefenseStat = createElement("div", "armorStat");
      armorDefenseStat.append(armorDefenseIcon, armorDefenseValue);

      const armorDefense = createElement("div", "armorDefense");
      armorDefense.append(armorDefenseStat);
      armorResStats.forEach((stat) => {
        armorDefense.append(stat);
      });
      armorDefense.append(armorSkills);

      const armorRarity = createElement("span", "armorRarity");
      armorRarity.textContent = `Rarity ${armor.rarity}`;

      const armorType = createElement("span", "armorType");
      armorType.textContent = armor.type;

      const slots = [...armor.slots];

      const armorTopRight = createElement("div", "armorTopRight");
      slots.forEach((slot) => {
        const slotImage = document.createElement("img");
        if (slot.rank == 4) {
          slotImage.src = "./media/decos/4-0.png";
        } else if (slot.rank == 3) {
          slotImage.src = "./media/decos/3-0.png";
        } else if (slot.rank == 2) {
          slotImage.src = "./media/decos/2-0.png";
        } else if (slot.rank == 1) {
          slotImage.src = "./media/decos/1-0.png";
        }
        armorTopRight.append(slotImage);
      });
      armorTopRight.append(armorType, armorRarity);

      const armorName = createElement("span");
      armorName.textContent = armor.name;

      const armorTopLeft = createElement("div", "armorTopLeft");
      armorTopLeft.append(armorName);

      const armorTop = createElement("div", "armorTop");
      armorTop.append(armorTopLeft, armorTopRight);

      const armorTab = createElement("div", "armorTab");
      armorTab.append(armorTop, armorDefense);

      fragment.append(armorTab);
    }
  });
  gearMenuWrapper.append(fragment);

  gearMenu.append(gearMenuWrapper);
}

async function getmhwArmors() {
  const url = "https://mhw-db.com/armor";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status ${response.status}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

function createElement(tag, className) {
  const el = document.createElement(tag);
  if (className) {
    el.classList.add(className);
  }
  return el;
}

let lastClicked;

gearBtns.forEach((button) => {
  button.addEventListener("click", () => {
    lastClicked = button.id;
    gearMenu.showModal();
    openSelection();
  });
});

const dialogExitBtn = document.querySelector(".dialogExit");
dialogExitBtn.addEventListener("click", () => {
  gearMenu.close();
});

gearMenu.addEventListener("close", () => {
  return;
});
