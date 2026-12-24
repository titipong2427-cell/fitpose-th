const EXERCISES = [
  // ================= MALE =================
  {
    id: "m-lat-pulldown",
    sketchfabId: "164f19da64494642be5b4a203c1b1468",
    gender: "male",
    name: "เลทพูลดาวน์ (ดึงหลัง)",
    en: "Lat Pulldown Machine",
    muscle: "หลัง",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 10–12 ครั้ง",
    restSec: 75,
    calories: 48,
    pose: "pulldown",
    steps: [
      "นั่งบนเบาะเครื่อง ปรับแผ่นล็อกต้นขาให้พอดีกับหน้าขา",
      "จับบาร์กว้างกว่าหัวไหล่เล็กน้อย เอนลำตัวไปด้านหลังประมาณ 10–15 องศา",
      "ออกแรงดึงบาร์ลงมาที่ระดับอกบน พร้อมกดไหล่ลงและบีบสะบัก",
      "ค่อย ๆ ผ่อนบาร์กลับขึ้นด้านบนอย่างควบคุมจนแขนเกือบเหยียดสุด"
    ],
    breath: "หายใจออกตอนดึงบาร์ลง หายใจเข้าตอนผ่อนขึ้น",
    caution: "อย่าใช้แรงเหวี่ยงโยกหลังไปข้างหลังมากเกินไป เพื่อป้องกันอาการปวดหลังล่าง"
  },
  {
    id: "m-chest-press-machine",
    gender: "male",
    name: "เชสต์เพรสแมชชีน",
    en: "Seated Chest Press Machine",
    muscle: "อก",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 10–12 ครั้ง",
    restSec: 75,
    calories: 46,
    pose: "machinepress",
    steps: [
      "ปรับระดับเบาะนั่งให้ด้ามจับอยู่ตรงกับระดับกลางหน้าอก",
      "พิงหลังและกดสะบักแนบพนัก วางเท้าราบมั่นคง",
      "ออกแรงดันด้ามจับไปด้านหน้าจนแขนเกือบเหยียดตรง (ไม่ล็อกข้อศอก)",
      "ค่อย ๆ ปล่อยกลับช้า ๆ จนรู้สึกตึงที่กล้ามเนื้อหน้าอก"
    ],
    breath: "หายใจออกขณะดันออก หายใจเข้าขณะดึงกลับ",
    caution: "อย่ายักไหล่ขึ้นระหว่างดัน เพราะจะทำให้บ่าเกร็งแทนหน้าอก"
  },
  {
    id: "m-leg-press",
    sketchfabId: "49ab42b9ee0c4e4fbd0407fb48b0a4d4",
    gender: "male",
    name: "เลกเพรสแมชชีน",
    en: "Leg Press Machine",
    muscle: "ขาและก้น",
    level: "ปานกลาง",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 12 ครั้ง",
    restSec: 90,
    calories: 65,
    pose: "legpress",
    steps: [
      "นั่งพิงเบาะให้หลังและสะโพกแนบสนิท วางเท้ากว้างเท่าหัวไหล่บนแป้นเหยียบ",
      "ปลดล็อกเซฟตี้แล้วค่อย ๆ งอเข่าลงจนทำมุมประมาณ 90 องศา",
      "ออกแรงส้นเท้าดันแป้นเหยียบขึ้น โดยไม่เหยียดเข่าจนล็อกตึง",
      "ควบคุมจังหวะลงช้า ๆ ทุกครั้ง"
    ],
    breath: "หายใจเข้าขณะลดน้ำหนักลง หายใจออกขณะดันขึ้น",
    caution: "ห้ามล็อกข้อเข่าจนสุด เพราะอาจเกิดแรงกดที่ข้อเข่ามากเกินไป"
  },
  {
    id: "m-cable-crunch",
    gender: "male",
    name: "เคเบิลครันช์",
    en: "Kneeling Cable Crunch",
    muscle: "หน้าท้อง",
    level: "ปานกลาง",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 15 ครั้ง",
    restSec: 60,
    calories: 40,
    pose: "crunch",
    steps: [
      "คุกเข่าหน้าเครื่องเคเบิล จับเชือกไว้ข้างศีรษะทั้งสองมือ",
      "เกร็งสะโพกให้อยู่นิ่ง แล้วม้วนตัวลงโดยใช้แรงกล้ามเนื้อหน้าท้อง",
      "ดึงข้อศอกลงมาใกล้หน้าขา พร้อมบีบหน้าท้องค้าง 1 วินาที",
      "ค่อย ๆ คลายลำตัวกลับขึ้นสู่ท่าเริ่มต้น"
    ],
    breath: "หายใจออกขณะม้วนตัวลง หายใจเข้าขณะยกตัวขึ้น",
    caution: "อย่าใช้แรงแขนดึงเชือก ให้เน้นการงอสันหลังส่วนหน้าท้องเท่านั้น"
  },
  {
    id: "m-pushup",
    gender: "male",
    name: "วิดพื้นมาตรฐาน",
    en: "Standard Push-Up",
    muscle: "อก",
    level: "มือใหม่",
    equip: "ไม่ต้องใช้อุปกรณ์",
    sets: "4 เซ็ต × 12–15 ครั้ง",
    restSec: 60,
    calories: 35,
    pose: "pushup",
    steps: [
      "วางฝ่ามือกว้างกว่าหัวไหล่เล็กน้อย แขนเหยียดตรง ลำตัวเป็นเส้นตรงตั้งแต่ศีรษะถึงส้นเท้า",
      "เกร็งหน้าท้องและก้นไว้ตลอดเวลา เพื่อไม่ให้หลังแอ่น",
      "ค่อย ๆ งอศอกลดหน้าอกลงจนเกือบแตะพื้น ทำมุมศอกประมาณ 45 องศา",
      "ออกแรงดันพื้นกลับขึ้นสู่ท่าเริ่มต้นจนแขนเกือบเหยียดตรง"
    ],
    breath: "หายใจเข้าขณะลดตัวลง และหายใจออกขณะดันตัวขึ้น",
    caution: "อย่ากางศอกออกเป็นมุม 90 องศา เพราะอาจทำให้ข้อไหล่บาดเจ็บได้"
  },
  {
    id: "m-db-press",
    gender: "male",
    name: "ดัมเบลเบนช์เพรส",
    en: "Dumbbell Chest Press",
    muscle: "อก",
    level: "ปานกลาง",
    equip: "ดัมเบล",
    sets: "4 เซ็ต × 10–12 ครั้ง",
    restSec: 75,
    calories: 48,
    pose: "press",
    steps: [
      "นอนหงายบนม้านั่งหรือเสื่อโยคะ ถือดัมเบลไว้ข้างหน้าอก งอศอกประมาณ 90 องศา",
      "กดสะบักลงแนบพื้นและวางเท้าราบมั่นคง",
      "ดันดัมเบลขึ้นตรง ๆ เหนือหน้าอก โดยไม่ล็อกข้อศอกจนสุด",
      "ค่อย ๆ ลดดัมเบลลงช้า ๆ อย่างควบคุมจนรู้สึกตึงที่หน้าอก"
    ],
    breath: "หายใจเข้าเมื่อลดดัมเบลลง และหายใจออกเมื่อดันขึ้น",
    caution: "เลือกน้ำหนักที่ควบคุมได้ อย่าเด้งดัมเบลลงเร็วเกินไป"
  },
  {
    id: "m-db-row",
    gender: "male",
    name: "ดัมเบลโรว์",
    en: "Bent-Over Dumbbell Row",
    muscle: "หลัง",
    level: "ปานกลาง",
    equip: "ดัมเบล",
    sets: "4 เซ็ต × 10–12 ครั้ง",
    restSec: 75,
    calories: 45,
    pose: "row",
    steps: [
      "ยืนแยกเท้าเท่าความกว้างหัวไหล่ งอเข่าเล็กน้อย พับสะโพกโน้มตัวไปข้างหน้าประมาณ 45 องศา",
      "หลังตรง เกร็งหน้าท้อง ปล่อยแขนถือดัมเบลห้อยลงตรง ๆ",
      "ดึงศอกขึ้นไปด้านหลังแนบลำตัว พร้อมบีบสะบักเข้าหากัน",
      "ค่อย ๆ ลดดัมเบลลงกลับสู่ท่าเริ่มต้น"
    ],
    breath: "หายใจออกขณะดึงดัมเบลขึ้น หายใจเข้าขณะลดลง",
    caution: "หลีกเลี่ยงการโก่งหลังล่างหรือใช้แรงเหวี่ยงจากลำตัว"
  },
  {
    id: "m-superman",
    gender: "male",
    name: "ซูเปอร์แมน",
    en: "Superman Hold",
    muscle: "หลัง",
    level: "มือใหม่",
    equip: "เสื่อโยคะ",
    sets: "3 เซ็ต × 12 ครั้ง (ค้าง 2 วิ)",
    restSec: 45,
    calories: 25,
    pose: "superman",
    steps: [
      "นอนคว่ำบนเสื่อโยคะ เหยียดแขนไปด้านหน้าและขาเหยียดตรง",
      "เกร็งหลังล่างและก้น ยกหน้าอก แขน และขาขึ้นจากพื้นพร้อมกัน",
      "ค้างไว้ประมาณ 2 วินาที โดยมองลงที่พื้นเพื่อให้คออยู่ในแนวเดียวกับสันหลัง",
      "ค่อย ๆ ลดตัวลงอย่างช้า ๆ"
    ],
    breath: "หายใจเข้าเตรียมพร้อม หายใจออกขณะยกตัวขึ้น",
    caution: "อย่าเงยคอขึ้นสูงเกินไป เพราะจะทำให้ปวดต้นคอ"
  },
  {
    id: "m-shoulder-press",
    gender: "male",
    name: "ดันไหล่ดัมเบล",
    en: "Overhead Dumbbell Press",
    muscle: "ไหล่",
    level: "ปานกลาง",
    equip: "ดัมเบล",
    sets: "4 เซ็ต × 10 ครั้ง",
    restSec: 75,
    calories: 42,
    pose: "overhead",
    steps: [
      "ยืนตรงหรือนั่งหลังตรง ถือดัมเบลไว้ระดับหัวไหล่ ฝ่ามือหันไปด้านหน้า",
      "เกร็งแกนกลางลำตัวเพื่อป้องกันหลังแอ่น",
      "ดันดัมเบลขึ้นเหนือศีรษะจนแขนเกือบเหยียดตรง",
      "ลดดัมเบลลงอย่างช้า ๆ กลับมาที่ระดับใบหูหรือหัวไหล่"
    ],
    breath: "หายใจออกตอนดันขึ้น หายใจเข้าตอนลดลง",
    caution: "หากรู้สึกปวดหลังล่าง ให้เปลี่ยนเป็นท่านั่งพิงพนักแทน"
  },
  {
    id: "m-bicep-curl",
    gender: "male",
    name: "ไบเซปเคิร์ล",
    en: "Dumbbell Bicep Curl",
    muscle: "แขน",
    level: "มือใหม่",
    equip: "ดัมเบล",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 60,
    calories: 30,
    pose: "curl",
    steps: [
      "ยืนตรง ถือดัมเบลแนบข้างลำตัว ฝ่ามือหันไปข้างหน้า",
      "ล็อกข้อศอกให้อยู่ชิดลำตัวตลอดการฝึก",
      "งอศอกยกดัมเบลขึ้นมาหาหัวไหล่ พร้อมบีบกล้ามเนื้อหน้าแขน",
      "ค่อย ๆ ลดดัมเบลลงช้า ๆ จนแขนเกือบเหยียดสุด"
    ],
    breath: "หายใจออกเมื่อยกดัมเบลขึ้น หายใจเข้าเมื่อลดลง",
    caution: "อย่าโยกลำตัวช่วยเหวี่ยงดัมเบลขึ้น"
  },
  {
    id: "m-squat",
    sketchfabId: "c476464294ed4a67bafb27ca7fc114a1",
    gender: "male",
    name: "สควอท",
    en: "Bodyweight / Goblet Squat",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "ไม่ต้องใช้อุปกรณ์",
    sets: "4 เซ็ต × 15 ครั้ง",
    restSec: 60,
    calories: 55,
    pose: "squat",
    steps: [
      "ยืนกางขาเท่าความกว้างหัวไหล่ ปลายเท้าเปิดออกเล็กน้อย 15–30 องศา",
      "ยืดอก หลังตรง ดันสะโพกไปด้านหลังพร้อมงอเข่าลง",
      "ย่อลงจนต้นขาขนานกับพื้น น้ำหนักลงที่กลางเท้าถึงส้นเท้า",
      "ออกแรงส้นเท้าดันตัวกลับขึ้นยืนตรง"
    ],
    breath: "หายใจเข้าขณะย่อตัวลง หายใจออกขณะดันตัวขึ้น",
    caution: "ระวังอย่าให้หัวเข่าหุบเข้าหากันขณะย่อหรือดันตัวขึ้น"
  },
  {
    id: "m-plank",
    gender: "male",
    name: "แพลงก์",
    en: "Forearm Plank",
    muscle: "หน้าท้อง",
    level: "มือใหม่",
    equip: "เสื่อโยคะ",
    sets: "3 เซ็ต × 45–60 วินาที",
    restSec: 45,
    calories: 28,
    pose: "plank",
    steps: [
      "วางข้อศอกตรงใต้หัวไหล่ แขนท่อนล่างวางขนานกันบนเสื่อ",
      "เหยียดขาไปด้านหลัง ตั้งปลายเท้า ลำตัวตรงเป็นไม้กระดาน",
      "เกร็งหน้าท้อง ก้น และต้นขาไว้ตลอดเวลา",
      "ค้างท่าไว้ตามเวลาที่กำหนดโดยไม่กลั้นหายใจ"
    ],
    breath: "หายใจเข้า–ออกสม่ำเสมอ ลึกและผ่อนคลาย",
    caution: "อย่าปล่อยให้สะโพกตกแอ่นลงหรือโด่งสูงเกินไป"
  },
  {
    id: "m-machine-shoulder-press",
    gender: "male",
    name: "โชลเดอร์เพรสแมชชีน",
    en: "Shoulder Press Machine",
    muscle: "ไหล่",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 10–12 ครั้ง",
    restSec: 75,
    calories: 44,
    pose: "overhead",
    steps: [
      "ปรับระดับเบาะนั่งให้ด้ามจับอยู่เสมอกับระดับหัวไหล่",
      "พิงหลังแนบพนัก วางเท้าราบมั่นคง",
      "ออกแรงดันด้ามจับขึ้นเหนือศีรษะจนแขนเกือบเหยียดตรง",
      "ค่อย ๆ ลดด้ามจับลงกลับมาระดับเดิมอย่างควบคุม"
    ],
    breath: "หายใจออกขณะดันขึ้น หายใจเข้าขณะลดลง",
    caution: "อย่าแอ่นหลังล่างออกจากพนักพิง และอย่าล็อกข้อศอกจนสุด"
  },
  {
    id: "m-cable-bicep-curl",
    gender: "male",
    name: "เคเบิลไบเซปเคิร์ล",
    en: "Cable Bicep Curl Machine",
    muscle: "แขน",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 60,
    calories: 32,
    pose: "curl",
    steps: [
      "ปรับสายเคเบิลไว้ตำแหน่งต่ำสุด ติดบาร์ตรงหรือเชือก",
      "ยืนตรง จับบาร์หงายฝ่ามือ ล็อกข้อศอกชิดลำตัว",
      "ออกแรงหน้าแขนดึงบาร์ขึ้นหาหัวไหล่ พร้อมบีบกล้ามเนื้อ",
      "ผ่อนบาร์ลงช้า ๆ รักษาแรงตึงของสายเคเบิลตลอดเวลา"
    ],
    breath: "หายใจออกขณะดึงบาร์ขึ้น หายใจเข้าขณะผ่อนลง",
    caution: "อย่าโยกลำตัวช่วยดึงน้ำหนัก"
  },
  {
    id: "m-seated-row-machine",
    sketchfabId: "201736c5f3974529a1c4fdc5e6bb6074",
    gender: "male",
    name: "ซีทเต็ดเคเบิลโรว์",
    en: "Seated Cable Row Machine",
    muscle: "หลัง",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 10–12 ครั้ง",
    restSec: 75,
    calories: 46,
    pose: "row",
    steps: [
      "นั่งบนเบาะ วางเท้าบนแป้นเหยียบ เข่างอเล็กน้อย หลังตรง",
      "จับด้ามจับแล้วดึงเข้ามาที่บริเวณสะดือ",
      "บีบสะบักเข้าหากันค้าง 1 วินาที",
      "ผ่อนแขนกลับไปด้านหน้าช้า ๆ โดยหลังยังตรง"
    ],
    breath: "หายใจออกขณะดึงเข้า หายใจเข้าขณะผ่อนออก",
    caution: "อย่าโก่งหลังหรือเหวี่ยงตัวไปด้านหลังมากเกินไป"
  },
  {
    id: "m-burpee",
    gender: "male",
    name: "เบอร์พี",
    en: "Full Burpee",
    muscle: "คาร์ดิโอ",
    level: "ขั้นสูง",
    equip: "ไม่ต้องใช้อุปกรณ์",
    sets: "3 เซ็ต × 12 ครั้ง",
    restSec: 60,
    calories: 80,
    pose: "jump",
    steps: [
      "เริ่มจากท่ายืนตรง จากนั้นย่อตัวลงวางมือบนพื้น",
      "ดีดขาไปด้านหลังเป็นท่าวิดพื้น และลดอกลงแตะพื้น",
      "ดันตัวขึ้นแล้วดึงเท้ากลับมาใกล้ฝ่ามือ",
      "กระโดดขึ้นตรง ๆ พร้อมชูมือเหนือศีรษะ"
    ],
    breath: "หายใจออกขณะดันตัวและกระโดดขึ้น",
    caution: "ลงพื้นด้วยปลายเท้าและงอเข่าเล็กน้อยเพื่อลดแรงกระแทก"
  },

  // ================= FEMALE =================
  {
    id: "f-lat-pulldown",
    sketchfabId: "164f19da64494642be5b4a203c1b1468",
    gender: "female",
    name: "เลทพูลดาวน์ (กระชับแผ่นหลัง)",
    en: "Lat Pulldown Machine",
    muscle: "หลัง",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12 ครั้ง",
    restSec: 60,
    calories: 40,
    pose: "pulldown",
    steps: [
      "นั่งบนเบาะเครื่อง ปรับแผ่นล็อกหน้าขาให้กระชับ",
      "จับบาร์กว้างกว่าหัวไหล่เล็กน้อย หลังตรง ยืดอกขึ้น",
      "ดึงบาร์ลงมาที่ระดับไหปลาร้า พร้อมบีบสะบักเข้าหากัน",
      "ผ่อนบาร์กลับขึ้นช้า ๆ อย่างควบคุม"
    ],
    breath: "หายใจออกตอนดึงลง หายใจเข้าตอนผ่อนขึ้น",
    caution: "อย่าห่อไหล่หรือโน้มตัวไปข้างหลังมากเกินไป"
  },
  {
    id: "f-leg-press",
    sketchfabId: "49ab42b9ee0c4e4fbd0407fb48b0a4d4",
    gender: "female",
    name: "เลกเพรส (ปั้นก้นและต้นขา)",
    en: "Leg Press Machine",
    muscle: "ขาและก้น",
    level: "ปานกลาง",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 12–15 ครั้ง",
    restSec: 75,
    calories: 58,
    pose: "legpress",
    steps: [
      "วางเท้าค่อนไปทางด้านบนของแป้นเหยียบเล็กน้อยเพื่อเน้นกล้ามเนื้อก้น",
      "หลังและสะโพกแนบสนิทกับเบาะตลอดการฝึก",
      "งอเข่าลงช้า ๆ จนได้มุมประมาณ 90 องศา",
      "ออกแรงส้นเท้าดันขึ้นโดยไม่ล็อกข้อเข่า"
    ],
    breath: "หายใจเข้าตอนงอเข่าลง หายใจออกตอนดันขึ้น",
    caution: "ไม่ปล่อยน้ำหนักกระแทกลงเร็วเกินไป และไม่ล็อกเข่า"
  },
  {
    id: "f-cable-kickback",
    gender: "female",
    name: "เคเบิลคิกแบ็ก (ยกกระชับก้น)",
    en: "Cable Glute Kickback",
    muscle: "ขาและก้น",
    level: "ปานกลาง",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × ข้างละ 15 ครั้ง",
    restSec: 45,
    calories: 38,
    pose: "lunge",
    steps: [
      "ใส่สายรัดข้อเท้ากับเครื่องเคเบิลด้านล่าง จับเสาเครื่องไว้เพื่อทรงตัว",
      "โน้มตัวไปข้างหน้าเล็กน้อย หลังตรง เกร็งหน้าท้อง",
      "เตะขาไปด้านหลังเฉียงขึ้นเล็กน้อย พร้อมบีบก้นค้างไว้ 1 วินาที",
      "ค่อย ๆ ดึงขากลับมาอย่างควบคุม แล้วสลับข้าง"
    ],
    breath: "หายใจออกขณะเตะขาไปด้านหลัง หายใจเข้าขณะดึงกลับ",
    caution: "อย่าแอ่นหลังล่างช่วยเหวี่ยงขา ให้ใช้แรงจากก้นเท่านั้น"
  },
  {
    id: "f-machine-crunch",
    gender: "female",
    name: "เคเบิลครันช์ (กระชับเอว)",
    en: "Cable Crunch Machine",
    muscle: "หน้าท้อง",
    level: "ปานกลาง",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 15 ครั้ง",
    restSec: 45,
    calories: 36,
    pose: "crunch",
    steps: [
      "คุกเข่าหน้าเครื่องเคเบิล จับเชือกข้างศีรษะ",
      "เกร็งสะโพกให้นิ่ง ม้วนลำตัวลงด้วยแรงหน้าท้อง",
      "ค้างไว้ 1 วินาทีที่จุดต่ำสุด แล้วค่อย ๆ ยกกลับขึ้น"
    ],
    breath: "หายใจออกขณะม้วนลง หายใจเข้าขณะยกขึ้น",
    caution: "เลือกน้ำหนักพอดีเพื่อให้โฟกัสที่หน้าท้องได้ชัดเจน"
  },
  {
    id: "f-glute-bridge",
    gender: "female",
    name: "กลูทบริดจ์ (ยกสะโพก)",
    en: "Glute Bridge",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "เสื่อโยคะ",
    sets: "4 เซ็ต × 15 ครั้ง",
    restSec: 45,
    calories: 32,
    pose: "bridge",
    steps: [
      "นอนหงายบนเสื่อ ชันเข่าขึ้น วางเท้าราบกว้างประมาณหัวไหล่",
      "วางแขนแนบข้างลำตัว ฝ่ามือคว่ำลงพื้น",
      "ออกแรงส้นเท้ายกสะโพกขึ้นจนหัวเข่า สะโพก และไหล่เป็นเส้นตรง",
      "บีบก้นค้างไว้ 2 วินาที แล้วค่อย ๆ ลดสะโพกลง"
    ],
    breath: "หายใจออกขณะยกสะโพกขึ้น หายใจเข้าขณะลดลง",
    caution: "หลีกเลี่ยงการแอ่นหลังล่างขึ้นสูงเกินไป ให้ใช้แรงจากก้นเป็นหลัก"
  },
  {
    id: "f-sumo-squat",
    gender: "female",
    name: "ซูโม่สควอท",
    en: "Sumo Squat",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "ไม่ต้องใช้อุปกรณ์",
    sets: "4 เซ็ต × 15 ครั้ง",
    restSec: 60,
    calories: 48,
    pose: "squat",
    steps: [
      "ยืนกางขากว้างกว่าหัวไหล่ ปลายเท้าชี้เฉียงออกด้านข้างประมาณ 45 องศา",
      "ยืดอก เกร็งหน้าท้อง มือประสานไว้ระดับหน้าอกหรือถือดัมเบล",
      "ย่อสะโพกลงตรง ๆ จนต้นขาขนานกับพื้น",
      "ออกแรงส้นเท้าและต้นขาด้านในดันตัวกลับขึ้น"
    ],
    breath: "หายใจเข้าขณะย่อลง หายใจออกขณะดันตัวขึ้น",
    caution: "หัวเข่าควรชี้ไปในทิศทางเดียวกับปลายเท้าเสมอ"
  },
  {
    id: "f-lunge",
    gender: "female",
    name: "รีเวิร์สลันจ์",
    en: "Reverse Lunge",
    muscle: "ขาและก้น",
    level: "ปานกลาง",
    equip: "ไม่ต้องใช้อุปกรณ์",
    sets: "3 เซ็ต × ข้างละ 12 ครั้ง",
    restSec: 60,
    calories: 46,
    pose: "lunge",
    steps: [
      "ยืนตรง แยกเท้าเท่าสะโพก เกร็งหน้าท้องให้ลำตัวมั่นคง",
      "ก้าวขาหนึ่งข้างไปด้านหลังแล้วย่อเข่าลงจนเข่าหลังเกือบแตะพื้น",
      "เข่าหน้าทำมุมประมาณ 90 องศา ไม่เลยปลายเท้ามากเกินไป",
      "ออกแรงส้นเท้าหน้าดึงตัวกลับมายืนตรง แล้วสลับข้าง"
    ],
    breath: "หายใจเข้าขณะก้าวลง หายใจออกขณะดันตัวกลับขึ้น",
    caution: "รักษาสมดุลของลำตัว อย่าเอียงตัวไปด้านหน้ามากเกินไป"
  },
  {
    id: "f-knee-pushup",
    gender: "female",
    name: "วิดพื้นแบบวางเข่า",
    en: "Knee Push-Up",
    muscle: "อก",
    level: "มือใหม่",
    equip: "เสื่อโยคะ",
    sets: "3 เซ็ต × 10–12 ครั้ง",
    restSec: 60,
    calories: 26,
    pose: "pushup",
    steps: [
      "วางมือบนเสื่อกว้างกว่าหัวไหล่เล็กน้อย วางเข่าลงบนพื้นโดยให้ลำตัวตั้งแต่หัวถึงเข่าเป็นเส้นตรง",
      "เกร็งหน้าท้องเพื่อไม่ให้หลังแอ่น",
      "ค่อย ๆ งอศอกลดหน้าอกลงใกล้พื้น",
      "ดันพื้นกลับขึ้นสู่ท่าเริ่มต้น"
    ],
    breath: "หายใจเข้าตอนลดตัวลง หายใจออกตอนดันขึ้น",
    caution: "อย่าดันก้นโด่งไปข้างหลัง ให้เน้นให้หน้าอกเคลื่อนลงตรง ๆ"
  },
  {
    id: "f-lateral-raise",
    gender: "female",
    name: "ยกดัมเบลข้างลำตัว",
    en: "Dumbbell Lateral Raise",
    muscle: "ไหล่",
    level: "มือใหม่",
    equip: "ดัมเบล",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 45,
    calories: 24,
    pose: "overhead",
    steps: [
      "ยืนตรง ถือดัมเบลน้ำหนักเบาแนบข้างลำตัว งอข้อศอกเล็กน้อย",
      "ค่อย ๆ กางแขนออกด้านข้างขึ้นจนเสมอกับระดับหัวไหล่",
      "ค้างไว้ 1 วินาที โดยไม่ยักไหล่ขึ้น",
      "ลดดัมเบลลงอย่างช้า ๆ และควบคุม"
    ],
    breath: "หายใจออกขณะยกแขนขึ้น หายใจเข้าขณะลดลง",
    caution: "ใช้น้ำหนักเบาและเน้นควบคุมจังหวะเพื่อลดอาการเกร็งที่คอ"
  },
  {
    id: "f-tricep-kickback",
    gender: "female",
    name: "ไตรเซปคิกแบ็ก (กระชับท้องแขน)",
    en: "Tricep Kickback",
    muscle: "แขน",
    level: "มือใหม่",
    equip: "ดัมเบล",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 45,
    calories: 22,
    pose: "row",
    steps: [
      "ยืนแยกเท้าเล็กน้อย พับสะโพกโน้มตัวไปข้างหน้า หลังตรง",
      "งอศอกยกต้นแขนขึ้นแนบข้างลำตัว",
      "เหยียดแขนท่อนล่างไปด้านหลังจนสุด พร้อมบีบกล้ามเนื้อหลังแขน",
      "ค่อย ๆ พับศอกกลับมาที่มุม 90 องศา"
    ],
    breath: "หายใจออกเมื่อเหยียดแขนไปด้านหลัง หายใจเข้าเมื่อพับกลับ",
    caution: "ตรึงต้นแขนให้นิ่ง อย่าแกว่งแขนขึ้นลงทั้งท่อน"
  },
  {
    id: "f-bird-dog",
    gender: "female",
    name: "เบิร์ดด็อก",
    en: "Bird-Dog",
    muscle: "หลัง",
    level: "มือใหม่",
    equip: "เสื่อโยคะ",
    sets: "3 เซ็ต × ข้างละ 10 ครั้ง",
    restSec: 45,
    calories: 24,
    pose: "plank",
    steps: [
      "เริ่มต้นในท่าคลาน มืออยู่ใต้หัวไหล่ เข่าอยู่ใต้สะโพก",
      "เกร็งหน้าท้อง เหยียดแขนขวาไปข้างหน้าและขาซ้ายไปด้านหลังพร้อมกัน",
      "ค้างท่าไว้ 2 วินาที โดยให้สะโพกขนานกับพื้น",
      "ค่อย ๆ ดึงกลับมาท่าเริ่มต้น แล้วสลับข้าง"
    ],
    breath: "หายใจออกขณะเหยียดแขนและขา หายใจเข้าขณะดึงกลับ",
    caution: "อย่าให้หลังล่างแอ่นลงขณะยกขาขึ้น"
  },
  {
    id: "f-bicycle-crunch",
    gender: "female",
    name: "ไบซิเคิลครันช์",
    en: "Bicycle Crunch",
    muscle: "หน้าท้อง",
    level: "ปานกลาง",
    equip: "เสื่อโยคะ",
    sets: "3 เซ็ต × ข้างละ 15 ครั้ง",
    restSec: 45,
    calories: 38,
    pose: "bridge",
    steps: [
      "นอนหงาย แตะปลายนิ้วเบา ๆ หลังศีรษะ ยกขาขึ้นงอเข่า 90 องศา",
      "บิดลำตัวยกไหล่ขวาเข้าหาเข่าซ้าย พร้อมเหยียดขาขวาออกไปตรง ๆ",
      "สลับข้างอย่างต่อเนื่องเป็นจังหวะเหมือนปั่นจักรยาน",
      "เน้นใช้กล้ามเนื้อหน้าท้องบิดลำตัว"
    ],
    breath: "หายใจออกทุกครั้งที่บิดลำตัวสลับข้าง",
    caution: "อย่าใช้มือดึงศีรษะหรือคอแรง ๆ เพราะจะทำให้ปวดคอ"
  },
  {
    id: "f-machine-chest-press",
    gender: "female",
    name: "เชสต์เพรสแมชชีน (กระชับอกและต้นแขน)",
    en: "Seated Chest Press Machine",
    muscle: "อก",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12 ครั้ง",
    restSec: 60,
    calories: 38,
    pose: "machinepress",
    steps: [
      "ปรับเบาะให้ด้ามจับอยู่ตรงระดับกลางหน้าอก",
      "พิงหลังแนบพนัก วางเท้าราบกับพื้น",
      "ออกแรงดันด้ามจับไปด้านหน้าจนแขนเกือบเหยียดตรง",
      "ค่อย ๆ ผ่อนกลับช้า ๆ อย่างควบคุม"
    ],
    breath: "หายใจออกขณะดันออก หายใจเข้าขณะผ่อนกลับ",
    caution: "อย่ายักไหล่ขึ้นระหว่างดันน้ำหนัก"
  },
  {
    id: "f-machine-shoulder-press",
    gender: "female",
    name: "โชลเดอร์เพรสแมชชีน (กระชับไหล่)",
    en: "Shoulder Press Machine",
    muscle: "ไหล่",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12 ครั้ง",
    restSec: 60,
    calories: 34,
    pose: "overhead",
    steps: [
      "ปรับเบาะให้ด้ามจับอยู่ระดับหัวไหล่",
      "พิงหลังแนบพนัก เกร็งหน้าท้องเล็กน้อย",
      "ดันด้ามจับขึ้นเหนือศีรษะแล้วค่อย ๆ ลดลง"
    ],
    breath: "หายใจออกตอนดันขึ้น หายใจเข้าตอนลดลง",
    caution: "เลือกน้ำหนักเบา–ปานกลางเพื่อควบคุมท่าได้สวย"
  },
  {
    id: "f-cable-tricep-push",
    gender: "female",
    name: "เคเบิลโรว์ (กระชับแผ่นหลัง)",
    en: "Seated Cable Row Machine",
    muscle: "หลัง",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 60,
    calories: 38,
    pose: "row",
    steps: [
      "นั่งหลังตรง วางเท้าบนแป้นเหยียบของเครื่อง",
      "ดึงด้ามจับเข้ามาใกล้สะดือ พร้อมบีบสะบัก",
      "ผ่อนแขนกลับช้า ๆ อย่างควบคุม"
    ],
    breath: "หายใจออกขณะดึงเข้า หายใจเข้าขณะผ่อนออก",
    caution: "ไม่โก่งหลังระหว่างดึงน้ำหนัก"
  },
  {
    id: "f-cable-curl",
    gender: "female",
    name: "เคเบิลเคิร์ล (กระชับแขน)",
    en: "Cable Bicep Curl Machine",
    muscle: "แขน",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 45,
    calories: 26,
    pose: "curl",
    steps: [
      "ปรับสายเคเบิลไว้ระดับต่ำสุด จับบาร์หงายฝ่ามือ",
      "ล็อกข้อศอกชิดลำตัว แล้วงอศอกดึงบาร์ขึ้น",
      "ผ่อนลงช้า ๆ เพื่อคงแรงตึงที่กล้ามเนื้อแขน"
    ],
    breath: "หายใจออกขณะดึงขึ้น หายใจเข้าขณะผ่อนลง",
    caution: "อย่าโยกหลังช่วยดึง"
  },
  {
    id: "f-hip-thrust-machine",
    sketchfabId: "1076a704673b4386966215962132cc51",
    gender: "female",
    name: "ฮิปทรัสต์แมชชีน (ปั้นก้นเด้ง)",
    en: "Hip Thrust Machine",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 12–15 ครั้ง",
    restSec: 60,
    calories: 56,
    pose: "hipthrust",
    steps: [
      "นั่งพิงเบาะหลังให้ขอบเบาะอยู่บริเวณสะบัก คาดสายรัดเหนือสะโพกให้กระชับ",
      "วางเท้าราบกว้างเท่าหัวไหล่บนแป้นเหยียบ เข่าทำมุมประมาณ 90 องศาเมื่อยกขึ้น",
      "ออกแรงส้นเท้าดันสะโพกขึ้นจนลำตัวเป็นเส้นตรง พร้อมบีบก้นค้าง 2 วินาที",
      "ค่อย ๆ ลดสะโพกลงอย่างควบคุมโดยไม่กระแทกน้ำหนัก"
    ],
    breath: "หายใจออกขณะดันสะโพกขึ้น หายใจเข้าขณะลดลง",
    caution: "เก็บคางมองไปข้างหน้าเล็กน้อย เพื่อไม่ให้หลังล่างแอ่นเกินไป"
  },
  {
    id: "f-hip-abduction",
    gender: "female",
    name: "ฮิปแอบดักชั่นแมชชีน (ก้นข้างกลม)",
    en: "Hip Abduction Machine",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "4 เซ็ต × 15–20 ครั้ง",
    restSec: 45,
    calories: 40,
    pose: "squat",
    steps: [
      "นั่งบนเบาะ ปรับแผ่นรองไว้ด้านนอกของต้นขา/หัวเข่า",
      "จับด้ามจับข้างตัว โน้มตัวไปด้านหน้าเล็กน้อยเพื่อโดนก้นข้างชัดขึ้น",
      "ออกแรงกางขาออกด้านข้างให้กว้างที่สุดเท่าที่ควบคุมได้ ค้าง 1 วินาที",
      "ค่อย ๆ หุบขากลับช้า ๆ อย่างควบคุม"
    ],
    breath: "หายใจออกขณะกางขาออก หายใจเข้าขณะหุบกลับ",
    caution: "ไม่ปล่อยน้ำหนักกระแทกกลับเร็ว ๆ"
  },
  {
    id: "f-hip-adduction",
    gender: "female",
    name: "ฮิปแอดดักชั่นแมชชีน (กระชับต้นขาด้านใน)",
    en: "Hip Adduction Machine",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 15 ครั้ง",
    restSec: 45,
    calories: 36,
    pose: "squat",
    steps: [
      "นั่งหลังตรงแนบพนัก วางต้นขาด้านในชิดกับแผ่นรอง",
      "ตั้งระยะกางขาให้อยู่ในระดับที่รู้สึกตึงสบาย ไม่ฝืน",
      "ออกแรงบีบขาเข้าหากันจนแผ่นรองเกือบชิด ค้าง 1 วินาที",
      "ค่อย ๆ ปล่อยกลับช้า ๆ อย่างควบคุม"
    ],
    breath: "หายใจออกขณะบีบขาเข้า หายใจเข้าขณะปล่อยออก",
    caution: "ใช้น้ำหนักเบา–ปานกลางเพื่อป้องกันอาการเจ็บขาหนีบ"
  },
  {
    id: "f-leg-curl-machine",
    gender: "female",
    name: "ซีทเต็ดเลกเคิร์ล (กระชับหลังขา)",
    en: "Seated Leg Curl Machine",
    muscle: "ขาและก้น",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 12–15 ครั้ง",
    restSec: 60,
    calories: 42,
    pose: "legpress",
    steps: [
      "ปรับพนักพิงและเบาะล็อกต้นขาให้แน่น ข้อเข่าอยู่ตรงกับจุดหมุนของเครื่อง",
      "วางส้นเท้าไว้บนลูกกลิ้งด้านล่าง",
      "ออกแรงงอเข่าดึงลูกกลิ้งลงด้านล่างจนรู้สึกตึงที่กล้ามเนื้อหลังขา",
      "ค่อย ๆ ผ่อนกลับขึ้นช้า ๆ โดยหลังยังแนบเบาะ"
    ],
    breath: "หายใจออกขณะงอเข่าดึงลง หายใจเข้าขณะผ่อนขึ้น",
    caution: "อย่ายกก้นออกจากเบาะขณะออกแรงดึง"
  },
  {
    id: "f-cable-tricep-pushdown",
    gender: "female",
    name: "เคเบิลไตรเซปพุชดาวน์ (ลดท้องแขนหย่อน)",
    en: "Cable Tricep Pushdown",
    muscle: "แขน",
    level: "มือใหม่",
    equip: "เครื่องเล่นยิม",
    sets: "3 เซ็ต × 15 ครั้ง",
    restSec: 45,
    calories: 28,
    pose: "curl",
    steps: [
      "ปรับสายเคเบิลไว้ตำแหน่งสูงสุด ติดเชือกหรือบาร์ตรง",
      "ยืนตรง โน้มตัวเล็กน้อย ล็อกข้อศอกชิดข้างลำตัว",
      "ออกแรงกดเชือกลงจนแขนเหยียดตรง พร้อมกางปลายเชือกออกเล็กน้อย",
      "ค่อย ๆ ผ่อนขึ้นกลับมามุม 90 องศาโดยข้อศอกยังนิ่ง"
    ],
    breath: "หายใจออกขณะกดลง หายใจเข้าขณะผ่อนขึ้น",
    caution: "อย่ากางศอกหรือใช้ไหล่กดแทนหลังแขน"
  },
  {
    id: "f-jumping-jack",
    gender: "female",
    name: "กระโดดตบ",
    en: "Jumping Jacks",
    muscle: "คาร์ดิโอ",
    level: "มือใหม่",
    equip: "ไม่ต้องใช้อุปกรณ์",
    sets: "3 เซ็ต × 40 วินาที",
    restSec: 30,
    calories: 44,
    pose: "jump",
    steps: [
      "ยืนตรง แขนแนบข้างลำตัว เท้าชิดกัน",
      "กระโดดกางขาออกพร้อมกับยกแขนขึ้นเหนือศีรษะ",
      "กระโดดกลับเข้าสู่ท่ายืนตรงอย่างนุ่มนวล",
      "ทำต่อเนื่องตามจังหวะที่สม่ำเสมอ"
    ],
    breath: "หายใจเป็นจังหวะสม่ำเสมอ ไม่กลั้นหายใจ",
    caution: "หากมีปัญหาข้อเข่า สามารถปรับเป็นก้าวขาออกด้านข้างแทนการกระโดดได้"
  }
];

const MUSCLE_GROUPS = ["ทั้งหมด", "อก", "หลัง", "ไหล่", "แขน", "หน้าท้อง", "ขาและก้น", "คาร์ดิโอ"];

const HERO_INFO = {
  male: {
    pill: "โหมดผู้ชาย · สร้างกล้ามเนื้อและพละกำลัง",
    title: "โปรแกรมท่าออกกำลังกายสำหรับผู้ชาย",
    desc: "ครบทั้งท่าบอดี้เวท ดัมเบล และเครื่องเล่นยิม พร้อมภาพ 3D เคลื่อนไหวสั้น ๆ และคำแนะนำเซ็ต–เวลาพัก"
  },
  female: {
    pill: "โหมดผู้หญิง · กระชับสัดส่วนและปั้นหุ่น",
    title: "โปรแกรมท่าออกกำลังกายสำหรับผู้หญิง",
    desc: "เน้นปั้นก้น ต้นขา หน้าท้อง ท้องแขน ทั้งท่าที่บ้านและเครื่องเล่นยิม พร้อมภาพ 3D เคลื่อนไหวสั้น ๆ"
  }
};

const POSE_IMAGES = {
  pulldown: "./images/lat_pulldown_3d.jpg",
  machinepress: "./images/chest_press_3d.jpg",
  press: "./images/chest_press_3d.jpg",
  pushup: "./images/chest_press_3d.jpg",
  legpress: "./images/leg_press_3d.jpg",
  squat: "./images/squat_3d.jpg",
  lunge: "./images/squat_3d.jpg",
  overhead: "./images/shoulder_press_3d.jpg",
  jump: "./images/jumping_jacks_3d.jpg",
  crunch: "./images/cable_crunch_3d.jpg",
  curl: "./images/bicep_curl_3d.jpg",
  plank: "./images/plank_3d.jpg",
  superman: "./images/superman_3d.jpg",
  row: "./images/dumbbell_row_3d.jpg",
  bridge: "./images/glute_bridge_3d.jpg",
  hipthrust: "./images/hip_thrust_3d.jpg"
};

function renderVisual(ex) {
  const imgUrl = POSE_IMAGES[ex.pose];
  if (imgUrl) {
    return `<img class="anat-img" src="${imgUrl}" alt="${ex.name} (${ex.en})" loading="lazy" />`;
  }
  return getPoseSvg(ex.pose, ex.gender);
}

// 3D-shaded, animated athletic SVG mannequin generator
function getPoseSvg(pose, gender = "male") {
  const isF = gender === "female";
  const topA = isF ? "#ff8fa3" : "#60d5ff";
  const topB = isF ? "#be185d" : "#1d4ed8";
  const skinA = isF ? "#ffe0cc" : "#f5cfa8";
  const skinB = isF ? "#d49a79" : "#b8825a";
  const shortA = isF ? "#4f46e5" : "#334155";
  const shortB = isF ? "#1e1b4b" : "#0f172a";
  const metalA = "#cbd5e1";
  const metalB = "#475569";
  const uid = `g3d_${pose}_${gender}_${Math.random().toString(36).slice(2, 6)}`;

  const defs = `
    <defs>
      <radialGradient id="${uid}_skin" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="${skinA}"/>
        <stop offset="100%" stop-color="${skinB}"/>
      </radialGradient>
      <linearGradient id="${uid}_top" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${topA}"/>
        <stop offset="100%" stop-color="${topB}"/>
      </linearGradient>
      <linearGradient id="${uid}_short" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${shortA}"/>
        <stop offset="100%" stop-color="${shortB}"/>
      </linearGradient>
      <linearGradient id="${uid}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${metalA}"/>
        <stop offset="100%" stop-color="${metalB}"/>
      </linearGradient>
      <radialGradient id="${uid}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(0,0,0,0.55)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
      </radialGradient>
    </defs>
  `;

  const floor = (y = 114) => `<ellipse cx="75" cy="${y}" rx="48" ry="8" fill="url(#${uid}_shadow)"/>`;

  const scenes = {
    pulldown: `
      ${floor(122)}
      <!-- Machine frame -->
      <rect x="64" y="10" width="8" height="106" rx="4" fill="url(#${uid}_metal)"/>
      <rect x="40" y="10" width="60" height="8" rx="4" fill="url(#${uid}_metal)"/>
      <rect x="86" y="34" width="24" height="58" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <rect x="46" y="88" width="38" height="8" rx="4" fill="#334155"/>
      <!-- Person seated -->
      <circle cx="62" cy="48" r="10" fill="url(#${uid}_skin)"/>
      <rect x="52" y="59" width="20" height="29" rx="10" fill="url(#${uid}_top)"/>
      <path d="M52 84 L74 84 L82 108 L72 111 L62 92 L54 111 L46 108 Z" fill="url(#${uid}_short)"/>
      <!-- Animated bar + arms -->
      <g class="anim-pulldown">
        <line x1="62" y1="16" x2="62" y2="30" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="30" y="28" width="64" height="5" rx="2.5" fill="url(#${uid}_metal)"/>
        <line x1="54" y1="64" x2="36" y2="32" stroke="url(#${uid}_skin)" stroke-width="7.5" stroke-linecap="round"/>
        <line x1="70" y1="64" x2="88" y2="32" stroke="url(#${uid}_skin)" stroke-width="7.5" stroke-linecap="round"/>
      </g>
    `,
    machinepress: `
      ${floor(122)}
      <!-- Chest Press Machine -->
      <rect x="32" y="26" width="12" height="86" rx="5" fill="url(#${uid}_metal)"/>
      <rect x="38" y="48" width="10" height="44" rx="4" fill="#1e293b"/>
      <rect x="40" y="88" width="34" height="8" rx="4" fill="#334155"/>
      <!-- Person seated -->
      <circle cx="56" cy="46" r="10" fill="url(#${uid}_skin)"/>
      <rect x="46" y="57" width="20" height="30" rx="10" fill="url(#${uid}_top)"/>
      <path d="M52 82 L76 82 L88 109 L78 112 L68 92 L56 92 Z" fill="url(#${uid}_short)"/>
      <!-- Animated handles pushing forward -->
      <g class="anim-legpress">
        <line x1="56" y1="64" x2="86" y2="62" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <rect x="84" y="48" width="6" height="28" rx="3" fill="url(#${uid}_metal)"/>
      </g>
    `,
    legpress: `
      ${floor(122)}
      <!-- 45 deg Leg Press Frame -->
      <path d="M22 96 L52 96 L40 60 L26 60 Z" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <line x1="94" y1="16" x2="122" y2="54" stroke="url(#${uid}_metal)" stroke-width="6" stroke-linecap="round"/>
      <!-- Person angled -->
      <circle cx="34" cy="54" r="10" fill="url(#${uid}_skin)"/>
      <path d="M36 66 L58 88 L46 98 L26 74 Z" fill="url(#${uid}_top)"/>
      <!-- Animated legs + sled -->
      <g class="anim-legpress">
        <line x1="54" y1="90" x2="96" y2="52" stroke="url(#${uid}_short)" stroke-width="11" stroke-linecap="round"/>
        <rect x="92" y="34" width="12" height="36" rx="4" transform="rotate(-38 98 52)" fill="url(#${uid}_metal)"/>
      </g>
    `,
    crunch: `
      ${floor(122)}
      <!-- Cable Tower -->
      <rect x="112" y="12" width="10" height="106" rx="4" fill="url(#${uid}_metal)"/>
      <line x1="112" y1="22" x2="82" y2="52" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- Kneeling person -->
      <line x1="52" y1="108" x2="72" y2="108" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round"/>
      <g class="anim-crunch">
        <circle cx="76" cy="48" r="10" fill="url(#${uid}_skin)"/>
        <rect x="58" y="58" width="22" height="44" rx="11" transform="rotate(-12 69 80)" fill="url(#${uid}_top)"/>
        <line x1="74" y1="64" x2="82" y2="50" stroke="url(#${uid}_skin)" stroke-width="7" stroke-linecap="round"/>
      </g>
    `,
    pushup: `
      ${floor(110)}
      <g class="anim-pushup">
        <circle cx="108" cy="60" r="10" fill="url(#${uid}_skin)"/>
        <path d="M98 64 L54 80 L48 92 L92 78 Z" fill="url(#${uid}_top)"/>
        <line x1="54" y1="84" x2="22" y2="102" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round"/>
        <line x1="94" y1="70" x2="104" y2="104" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
      </g>
    `,
    press: `
      ${floor(116)}
      <!-- Bench -->
      <rect x="28" y="84" width="84" height="10" rx="5" fill="#334155"/>
      <rect x="40" y="94" width="8" height="18" rx="3" fill="#475569"/>
      <rect x="92" y="94" width="8" height="18" rx="3" fill="#475569"/>
      <!-- Person lying -->
      <circle cx="104" cy="72" r="10" fill="url(#${uid}_skin)"/>
      <rect x="56" y="72" width="38" height="14" rx="7" fill="url(#${uid}_top)"/>
      <line x1="56" y1="79" x2="28" y2="96" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round"/>
      <!-- Animated dumbbell press -->
      <g class="anim-press">
        <line x1="82" y1="74" x2="82" y2="46" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <rect x="68" y="38" width="28" height="9" rx="4.5" fill="url(#${uid}_metal)"/>
      </g>
    `,
    row: `
      ${floor(120)}
      <line x1="56" y1="78" x2="50" y2="112" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round"/>
      <circle cx="96" cy="40" r="10" fill="url(#${uid}_skin)"/>
      <path d="M88 46 L52 72 L60 84 L96 58 Z" fill="url(#${uid}_top)"/>
      <g class="anim-row">
        <line x1="82" y1="56" x2="86" y2="88" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <rect x="74" y="86" width="24" height="9" rx="4.5" fill="url(#${uid}_metal)"/>
      </g>
    `,
    overhead: `
      ${floor(120)}
      <line x1="65" y1="84" x2="58" y2="114" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round"/>
      <line x1="85" y1="84" x2="92" y2="114" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round"/>
      <circle cx="75" cy="44" r="10" fill="url(#${uid}_skin)"/>
      <rect x="61" y="54" width="28" height="34" rx="12" fill="url(#${uid}_top)"/>
      <g class="anim-press">
        <line x1="62" y1="58" x2="46" y2="34" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <line x1="88" y1="58" x2="104" y2="34" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <rect x="34" y="26" width="22" height="8" rx="4" fill="url(#${uid}_metal)"/>
        <rect x="94" y="26" width="22" height="8" rx="4" fill="url(#${uid}_metal)"/>
      </g>
    `,
    curl: `
      ${floor(120)}
      <line x1="66" y1="82" x2="60" y2="114" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round"/>
      <line x1="82" y1="82" x2="88" y2="114" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round"/>
      <circle cx="74" cy="34" r="10" fill="url(#${uid}_skin)"/>
      <rect x="62" y="44" width="24" height="38" rx="12" fill="url(#${uid}_top)"/>
      <g class="anim-curl">
        <line x1="72" y1="58" x2="98" y2="66" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <rect x="92" y="58" width="20" height="8" rx="4" fill="url(#${uid}_metal)"/>
      </g>
    `,
    squat: `
      ${floor(120)}
      <g class="anim-squat">
        <circle cx="75" cy="32" r="10" fill="url(#${uid}_skin)"/>
        <rect x="61" y="44" width="28" height="32" rx="12" fill="url(#${uid}_top)"/>
        <line x1="74" y1="50" x2="106" y2="54" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <path d="M68 74 L90 88 L76 112" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
    `,
    plank: `
      ${floor(110)}
      <g class="anim-plank">
        <circle cx="112" cy="68" r="10" fill="url(#${uid}_skin)"/>
        <path d="M102 72 L40 82 L38 94 L100 84 Z" fill="url(#${uid}_top)"/>
        <line x1="42" y1="88" x2="22" y2="100" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round"/>
        <line x1="98" y1="76" x2="98" y2="100" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        <line x1="98" y1="100" x2="114" y2="100" stroke="url(#${uid}_skin)" stroke-width="7" stroke-linecap="round"/>
      </g>
    `,
    bridge: `
      ${floor(112)}
      <circle cx="28" cy="88" r="10" fill="url(#${uid}_skin)"/>
      <g class="anim-bridge">
        <path d="M36 90 L86 64 L92 78 L42 102 Z" fill="url(#${uid}_top)"/>
        <line x1="88" y1="70" x2="114" y2="102" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round"/>
      </g>
    `,
    lunge: `
      ${floor(120)}
      <g class="anim-squat">
        <circle cx="72" cy="30" r="10" fill="url(#${uid}_skin)"/>
        <rect x="60" y="42" width="24" height="34" rx="11" fill="url(#${uid}_top)"/>
        <path d="M72 74 L100 82 L100 112" stroke="url(#${uid}_short)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M72 74 L46 94 L28 112" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
    `,
    jump: `
      ${floor(122)}
      <g class="anim-jump">
        <circle cx="75" cy="34" r="10" fill="url(#${uid}_skin)"/>
        <rect x="62" y="46" width="26" height="32" rx="12" fill="url(#${uid}_top)"/>
        <g class="anim-arms">
          <line x1="64" y1="52" x2="42" y2="28" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
          <line x1="86" y1="52" x2="108" y2="28" stroke="url(#${uid}_skin)" stroke-width="8" stroke-linecap="round"/>
        </g>
        <line x1="68" y1="78" x2="50" y2="108" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round"/>
        <line x1="82" y1="78" x2="100" y2="108" stroke="url(#${uid}_short)" stroke-width="9" stroke-linecap="round"/>
      </g>
    `
  };

  return `<svg viewBox="0 0 150 132" fill="none" role="img" aria-label="ภาพเคลื่อนไหวท่าออกกำลังกาย">${defs}${scenes[pose] || scenes.squat}</svg>`;
}

// App State
const state = {
  gender: "male",
  muscle: "ทั้งหมด",
  level: "all",
  equip: "all",
  search: "",
  plan: JSON.parse(localStorage.getItem("fitpose_plan_v1") || "[]"),
  activeExercise: null,
  timerInterval: null,
  timerRemaining: 60
};

const $ = id => document.getElementById(id);
const bodyEl = document.body;
const genderBtns = document.querySelectorAll(".gender-btn");
const muscleChipsEl = $("muscleChips");
const exerciseGridEl = $("exerciseGrid");
const emptyStateEl = $("emptyState");
const searchInput = $("searchInput");
const levelFilter = $("levelFilter");
const equipFilter = $("equipFilter");
const resetFiltersBtn = $("resetFiltersBtn");
const heroPill = $("heroPill");
const heroTitle = $("heroTitle");
const heroDesc = $("heroDesc");
const statTotal = $("statTotal");
const statShowing = $("statShowing");
const statDone = $("statDone");
const detailModal = $("detailModal");
const closeModalBtn = $("closeModalBtn");
const modalSvg = $("modalSvg");
const modalMuscle = $("modalMuscle");
const modalLevel = $("modalLevel");
const modalEquip = $("modalEquip");
const modalTitle = $("modalTitle");
const modalEn = $("modalEn");
const modalSets = $("modalSets");
const modalRest = $("modalRest");
const modalCal = $("modalCal");
const modalSteps = $("modalSteps");
const modalBreath = $("modalBreath");
const modalCaution = $("modalCaution");
const modalAddPlanBtn = $("modalAddPlanBtn");
const timerDisplay = $("timerDisplay");
const timerStartBtn = $("timerStartBtn");
const timerResetBtn = $("timerResetBtn");
const openPlanBtn = $("openPlanBtn");
const closePlanBtn = $("closePlanBtn");
const planDrawer = $("planDrawer");
const planCount = $("planCount");
const planList = $("planList");
const planSummaryText = $("planSummaryText");
const planTotalCal = $("planTotalCal");
const planDoneRatio = $("planDoneRatio");
const clearPlanBtn = $("clearPlanBtn");

function savePlan() {
  localStorage.setItem("fitpose_plan_v1", JSON.stringify(state.plan));
  planCount.textContent = state.plan.length;
  renderStats();
}

function renderChips() {
  muscleChipsEl.innerHTML = MUSCLE_GROUPS.map(m =>
    `<button class="chip ${state.muscle === m ? "active" : ""}" data-muscle="${m}">${m}</button>`
  ).join("");
  muscleChipsEl.querySelectorAll(".chip").forEach(btn =>
    btn.addEventListener("click", () => {
      state.muscle = btn.dataset.muscle;
      renderChips();
      renderExercises();
    })
  );
}

function renderHero() {
  const info = HERO_INFO[state.gender];
  heroPill.textContent = info.pill;
  heroTitle.textContent = info.title;
  heroDesc.textContent = info.desc;
}

function getFilteredExercises() {
  const q = state.search.trim().toLowerCase();
  return EXERCISES.filter(ex =>
    ex.gender === state.gender &&
    (state.muscle === "ทั้งหมด" || ex.muscle === state.muscle) &&
    (state.level === "all" || ex.level === state.level) &&
    (state.equip === "all" || ex.equip === state.equip) &&
    (!q || ex.name.toLowerCase().includes(q) || ex.en.toLowerCase().includes(q) || ex.muscle.toLowerCase().includes(q) || ex.equip.toLowerCase().includes(q))
  );
}

function renderStats(n) {
  statTotal.textContent = EXERCISES.filter(e => e.gender === state.gender).length;
  if (typeof n === "number") statShowing.textContent = n;
  statDone.textContent = state.plan.filter(p => p.done).length;
}

const isInPlan = id => state.plan.some(p => p.id === id);

function renderExercises() {
  const list = getFilteredExercises();
  renderStats(list.length);
  if (!list.length) {
    exerciseGridEl.innerHTML = "";
    emptyStateEl.classList.remove("hidden");
    return;
  }
  emptyStateEl.classList.add("hidden");
  exerciseGridEl.innerHTML = list.map(ex => {
    const added = isInPlan(ex.id);
    return `
      <article class="exercise-card" data-id="${ex.id}">
        <div class="card-visual ${POSE_IMAGES[ex.pose] ? "has-photo" : ""}">
          <span class="card-live-badge"><span class="card-live-dot"></span>${ex.sketchfabId ? "🎬 3D หมุนได้" : "3D"}</span>
          ${renderVisual(ex)}
          <span class="card-equip-badge">${ex.equip}</span>
        </div>
        <div class="card-body">
          <div class="badge-row">
            <span class="tag muscle-tag">${ex.muscle}</span>
            <span class="tag level-tag">${ex.level}</span>
            ${ex.equip === "เครื่องเล่นยิม" ? `<span class="tag equip-tag">เครื่องเล่น</span>` : ""}
          </div>
          <h3 class="card-title">${ex.name}</h3>
          <p class="card-en">${ex.en}</p>
          <div class="card-meta">
            <span><strong>${ex.sets}</strong></span>
            <span>พัก ${ex.restSec} วิ</span>
          </div>
          <button class="quick-add-btn ${added ? "added" : ""}" data-add-id="${ex.id}">
            ${added ? "✓ อยู่ในตารางฝึกแล้ว" : "+ เพิ่มลงตารางฝึก"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  exerciseGridEl.querySelectorAll(".exercise-card").forEach(card =>
    card.addEventListener("click", e => {
      if (e.target.closest(".quick-add-btn")) return;
      const ex = EXERCISES.find(x => x.id === card.dataset.id);
      if (ex) openModal(ex);
    })
  );
  exerciseGridEl.querySelectorAll(".quick-add-btn").forEach(btn =>
    btn.addEventListener("click", e => {
      e.stopPropagation();
      togglePlanItem(btn.dataset.addId);
      renderExercises();
    })
  );
}

function togglePlanItem(id) {
  const idx = state.plan.findIndex(p => p.id === id);
  idx >= 0 ? state.plan.splice(idx, 1) : state.plan.push({ id, done: false });
  savePlan();
  renderPlanDrawer();
}

function renderPlanDrawer() {
  if (!state.plan.length) {
    planList.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">ยังไม่มีท่าในตารางฝึกวันนี้<br/>กด "+ เพิ่มลงตารางฝึก" จากหน้าหลักได้เลย</p>`;
    planSummaryText.textContent = "ยังไม่ได้เลือกท่าออกกำลังกาย";
    planTotalCal.textContent = "0 kcal";
    planDoneRatio.textContent = "0/0";
    return;
  }
  let totalCal = 0, doneCount = 0;
  planList.innerHTML = state.plan.map(item => {
    const ex = EXERCISES.find(e => e.id === item.id);
    if (!ex) return "";
    totalCal += ex.calories;
    if (item.done) doneCount++;
    return `
      <div class="plan-item ${item.done ? "done" : ""}">
        <input type="checkbox" class="plan-check" data-check-id="${ex.id}" ${item.done ? "checked" : ""} />
        <div class="plan-item-info">
          <div class="plan-item-title">${ex.name}</div>
          <div class="plan-item-sub">${ex.gender === "male" ? "♂ ชาย" : "♀ หญิง"} · ${ex.sets} · ~${ex.calories} kcal</div>
        </div>
        <button class="plan-remove" data-remove-id="${ex.id}" aria-label="ลบ">✕</button>
      </div>
    `;
  }).join("");
  planSummaryText.textContent = `เลือกไว้ทั้งหมด ${state.plan.length} ท่า`;
  planTotalCal.textContent = `${totalCal} kcal`;
  planDoneRatio.textContent = `${doneCount}/${state.plan.length}`;
  planList.querySelectorAll(".plan-check").forEach(chk =>
    chk.addEventListener("change", () => {
      const t = state.plan.find(p => p.id === chk.dataset.checkId);
      if (t) t.done = chk.checked;
      savePlan();
      renderPlanDrawer();
    })
  );
  planList.querySelectorAll(".plan-remove").forEach(btn =>
    btn.addEventListener("click", () => {
      state.plan = state.plan.filter(p => p.id !== btn.dataset.removeId);
      savePlan();
      renderPlanDrawer();
      renderExercises();
    })
  );
}

const formatTime = sec => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  timerStartBtn.textContent = "เริ่มจับเวลา";
}

function openModal(ex) {
  state.activeExercise = ex;
  stopTimer();
  state.timerRemaining = ex.restSec;
  timerDisplay.textContent = formatTime(state.timerRemaining);
  modalSvg.classList.toggle("has-photo", Boolean(POSE_IMAGES[ex.pose]) && !ex.sketchfabId);
  modalSvg.classList.toggle("has-sketchfab", Boolean(ex.sketchfabId));
  modalSvg.innerHTML = ex.sketchfabId
    ? `<iframe class="sketchfab-frame" title="${ex.name}" allow="autoplay; fullscreen; xr-spatial-tracking" src="https://sketchfab.com/models/${ex.sketchfabId}/embed?autostart=1&ui_infos=0&ui_watermark=0&ui_hint=0"></iframe>`
    : renderVisual(ex);
  modalMuscle.textContent = ex.muscle;
  modalLevel.textContent = ex.level;
  modalEquip.textContent = ex.equip;
  modalTitle.textContent = ex.name;
  modalEn.textContent = ex.en;
  modalSets.textContent = ex.sets;
  modalRest.textContent = `${ex.restSec} วินาที`;
  modalCal.textContent = `~${ex.calories} kcal`;
  modalSteps.innerHTML = ex.steps.map(s => `<li>${s}</li>`).join("");
  modalBreath.textContent = ex.breath;
  modalCaution.textContent = ex.caution;
  updateModalAddBtn();
  detailModal.classList.remove("hidden");
}

function updateModalAddBtn() {
  if (!state.activeExercise) return;
  modalAddPlanBtn.textContent = isInPlan(state.activeExercise.id)
    ? "✓ อยู่ในตารางฝึกแล้ว (กดเพื่อนำออก)"
    : "+ เพิ่มลงตารางฝึกวันนี้";
}

function closeModal() {
  stopTimer();
  detailModal.classList.add("hidden");
}

genderBtns.forEach(btn =>
  btn.addEventListener("click", () => {
    state.gender = btn.dataset.gender;
    bodyEl.dataset.gender = state.gender;
    genderBtns.forEach(b => {
      const a = b === btn;
      b.classList.toggle("active", a);
      b.setAttribute("aria-selected", String(a));
    });
    renderHero();
    renderExercises();
  })
);

searchInput.addEventListener("input", e => { state.search = e.target.value; renderExercises(); });
levelFilter.addEventListener("change", e => { state.level = e.target.value; renderExercises(); });
equipFilter.addEventListener("change", e => { state.equip = e.target.value; renderExercises(); });
resetFiltersBtn.addEventListener("click", () => {
  state.search = ""; state.muscle = "ทั้งหมด"; state.level = "all"; state.equip = "all";
  searchInput.value = ""; levelFilter.value = "all"; equipFilter.value = "all";
  renderChips(); renderExercises();
});
closeModalBtn.addEventListener("click", closeModal);
detailModal.addEventListener("click", e => { if (e.target === detailModal) closeModal(); });
modalAddPlanBtn.addEventListener("click", () => {
  if (!state.activeExercise) return;
  togglePlanItem(state.activeExercise.id);
  updateModalAddBtn();
  renderExercises();
});
timerStartBtn.addEventListener("click", () => {
  if (state.timerInterval) { stopTimer(); return; }
  if (state.timerRemaining <= 0 && state.activeExercise) state.timerRemaining = state.activeExercise.restSec;
  timerStartBtn.textContent = "หยุดชั่วคราว";
  state.timerInterval = setInterval(() => {
    state.timerRemaining--;
    timerDisplay.textContent = formatTime(Math.max(0, state.timerRemaining));
    if (state.timerRemaining <= 0) {
      stopTimer();
      timerDisplay.textContent = "หมดเวลาพัก!";
    }
  }, 1000);
});
timerResetBtn.addEventListener("click", () => {
  stopTimer();
  if (state.activeExercise) {
    state.timerRemaining = state.activeExercise.restSec;
    timerDisplay.textContent = formatTime(state.timerRemaining);
  }
});
openPlanBtn.addEventListener("click", () => { renderPlanDrawer(); planDrawer.classList.remove("hidden"); });
closePlanBtn.addEventListener("click", () => planDrawer.classList.add("hidden"));
planDrawer.addEventListener("click", e => { if (e.target === planDrawer) planDrawer.classList.add("hidden"); });
clearPlanBtn.addEventListener("click", () => { state.plan = []; savePlan(); renderPlanDrawer(); renderExercises(); });

renderHero();
renderChips();
planCount.textContent = state.plan.length;
renderExercises();
