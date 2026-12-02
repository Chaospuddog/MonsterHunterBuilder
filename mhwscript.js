const gearBtns = document.querySelectorAll(".singleTab button");
const gearMenu = document.querySelector("dialog");

async function openSelection() {
  const mhwArmors = await getmhwArmors();
  createArmorTab(mhwArmors);
}

function createArmorTab(armors) {
  armors.forEach((armor) => {
    const armorSkills = document.createElement("div");
    armorSkills.classList.add("armorStat");
    armor.skills.forEach((skill) => {
      const skillLevel = document.createElement("span");
      skillLevel.classList.add("armorStatFraction");
      skillLevel.textContent = skill.level;

      const skillName = document.createElement("span");
      skillName.classList.add("armorStatValue");
      skillName.textContent = skill.skillName;
      armorSkills.append(skillLevel, skillName);
    });

    const armorResistances = Object.values(armor.resistances);
    const armorResStats = armorResistances.map((res) => {
      const armorResStat = document.createElement("div");
      armorResStat.classList.add("armorStat");

      const armorResIcon = document.createElement("img");
      armorResIcon.classList.add("armorStatIcon");
      armorResIcon.src = "./media/arms-icon.png";

      const armorResValue = document.createElement("span");
      armorResValue.classList.add("armorStatValue");
      armorResValue.textContent = `${res}`;

      armorResStat.append(armorResIcon, armorResValue);
      return armorResStat;
    });

    const armorDefenseValue = document.createElement("span");
    armorDefenseValue.classList.add("armorStatValue");
    armorDefenseValue.textContent = `${armor.defense.augmented} | ${armor.defense.base} | ${armor.defense.max}`;

    const armorDefenseIcon = document.createElement("img");
    armorDefenseIcon.classList.add("armorStatIcon");
    armorDefenseIcon.src = "./media/arms-icon.png";

    const armorDefenseStat = document.createElement("div");
    armorDefenseStat.classList.add("armorStat");
    armorDefenseStat.append(armorDefenseIcon, armorDefenseValue);

    const armorDefs = Object.values(armor.defense);
    console.log(armorDefs);

    const armorBottom = document.createElement("div");
    armorBottom.classList.add("armorBottom");
    armorBottom.append(armorDefenseStat);
    armorResStats.forEach((stat) => {
      armorBottom.append(stat);
    });
    armorBottom.append(armorSkills);

    const armorRarity = document.createElement("span");
    armorRarity.classList = "armorRarity";
    armorRarity.textContent = `Rarity ${armor.rarity}`;

    const armorType = document.createElement("span");
    armorType.classList = "armorType";
    armorType.textContent = armor.type;

    const slots = [...armor.slots];

    const armorTopRight = document.createElement("div");
    armorTopRight.classList.add("armorTopRight");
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

    const armorName = document.createElement("span");
    armorName.textContent = armor.name;

    const armorTopLeft = document.createElement("div");
    armorTopLeft.classList.add("armorTopLeft");
    armorTopLeft.append(armorName);

    const armorTop = document.createElement("div");
    armorTop.classList.add("armorTop");
    armorTop.append(armorTopLeft, armorTopRight);

    const armorTab = document.createElement("div");
    armorTab.classList.add("armorTab");
    armorTab.append(armorTop, armorBottom);

    console.dir(armorTab);
    gearMenu.append(armorTab);
  });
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

gearBtns.forEach((button) => {
  button.addEventListener("click", () => {
    gearMenu.showModal();
  });
});

const dialogExitBtn = document.querySelector(".dialogExit");
dialogExitBtn.addEventListener("click", () => {
  gearMenu.close();
});

openSelection();
