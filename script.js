const API_URL = "https://script.google.com/macros/s/AKfycbwGCQ-HV2qXIEGj3oR6Jttc1yLrs6_O-OA9sYH72THHtuExKmnj3PJ2LZ7zZnY28hhp/exec";

async function submitForm() {
    const formData = new FormData();
    formData.append("name", document.getElementById("name").value);
    formData.append("phone", document.getElementById("phone").value);
    formData.append("address", document.getElementById("address").value);
    formData.append("detail", document.getElementById("detail").value);
    formData.append("date", document.getElementById("date").value);
    formData.append("jobtype", document.getElementById("jobtype").value);
    formData.append("staff", document.getElementById("staff").value);

    const files = document.getElementById("files").files;
    for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
    }

    try {
        await fetch(API_URL, { method: "POST", body: formData });
        alert("บันทึกสำเร็จ");
    } catch (e) {
        alert("ส่งข้อมูลไม่สำเร็จ");
    }
}
