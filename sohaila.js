const welcomebtn = document.getElementById("welcomebtn");
const welcomebox = document.getElementById("welcomebox");
const themebtn = document.getElementById("themebtn");
const toggleordersbtn = document.getElementById("toggleordersbtn");
const orderssection = document.getElementById("orderssection");
const selectproductbtns = document.querySelectorAll("selectproductbtns");
const productfield = document.getElementById("productfield");
const orderform = document.getElementById("orderform");
const ordersult = document.getElementById("ordersult");

let welcomecount =0;

welcomebtn.addEventListener("click", () =>{
    welcomecount += 1;
    welcomebox.textContent=`أهلا بك مجددا! تتعرف هنا علي كيفيه عرض المنتجات وإستقبال الطلبات في المتاجر الإلكترون(عددمرات الترحيب :${welcomecount})`;
});

themebtn.addEventListener("click",()=> {
    document.body.classList.toggle("alt-them");
});

toggleordersbtn.addEventListener("click",() =>{
    const ishidden = orderssection.style.display ==="none";
    orderssection.style.display = ishidden ? "block" : "none";
});

selectproductbtns.forEach((btn)) => {
    btn.addEventListener("click",()=>{
        const chosenproduct = btn.getattribute("data-product");
        productfield.value = chosenproduct;
        ordersult.textContent = `تم اختيار:${chosenproduct}-يمكنك الآن إكمال بياناتك وإرسال الطلب.`;
        orderssection.style.display ="block";
        orderssection.scrollIntoView({behavior: "smooth"});
    })
};

orderform.addEventListener("submit",(event)=>{
    event.proventdefault();
    const product = productfield.value.trim();
    const cutomername = document.getElementById("namefield").value.trim();
    const cutomerphone = document.getElementById("phonefield").value.trim();

    orderresult.textContent = `تم تسجيل الطلب "${product}" بإسم ${customername} (${customerphone})بنجاح !`;
    orderform.requestFullscreen();
}
)

function showPage(pageId){
    document.querySelectorAll(".page").forEach(function(sec){
        sec.classList.remove("active");});
        const target = document.getElementById(pageId);
        if (target) {
            target.classList.add("active");
        }
}
document querySelectorAll(".next-btn").forEach(function(btn){
    btn.addEventListener("click", funtion(){
        showPage(btn.getAttribute("data-next"));
    });
});

    document.querySelectorAll(".navbar a").forEach(function(link){
        link.addEventListener("click", function (e){
            e.preventDefault();
            const targetId = link.getAttribute("href").replace("#", "");
            showPage(targetId);
        });

const slides = document.querySelectorAll(".custom-slide");
const prevslidebtn = document.getElementById("prevslidebtn");
const nextslidebtn = document.getElementById("nextslidebtn");
const slidecounter = document.getElementById("customcounter");
let currentslideindex = 0;

function rendercustomslides() {
    if (customslides-length === 0) return;
}

customslides.forEach(function (slide, i) {
    slide.classList.toggle("active-custom-slide" , i === customindex);
});

if (slidecounter) {
    customcounter.textContent = ( customindex + 1) +"/"+ customslides.length;
}

if (prevslidebtn) {
    prevslidebtn.addEventListener("click", function() {
        currentslideindex = ( customindex - 1 + customslides .length) % customslides.length;
        rendercustomslides();
    });
}

if (nextslidebtn) {
    nextslidebtn.addEventListener("click", function () {
        currentslideindex = (customindex + 1) % customslides.length;
        rendercustomslides();
    });
}

rendercustomslides();