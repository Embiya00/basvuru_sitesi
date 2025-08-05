
<template>
  <Toast />
  <div class="grid">
    <Button class="solOk" label="" icon="pi pi-arrow-left" severity="info" @click="goToHomeview" rounded />
  </div>
  <!--
    <div class="col-12 lg:col-8 bg-blue-500">asd</div>
    <div class="col-12 lg:col-4 bg-red-500">asd</div>
  -->




  <div class="form-wrapper">


    <Card class="col-12 lg:col-8 card-left" style="width: 22rem; overflow: hidden">
      <template #title>Cv'de Kesinlikle olması gereken bilgiler</template>
      <template #content>
        <ul>
          <li>Kendiniz hakkındaki temel bilgiler:
            <ul>
              <li>Ad</li>
              <li>Soyad...</li>
            </ul>
          </li>
          <li>Hangi dillerde yetkin olduğunuz.</li>
          <li>Hangi Üniversiteden mezun olduğunuz.</li>
          <li>Sahip olduğunuz sertifikalar.</li>
          <li>Linkedin, Github profilleriniz.</li>
          <li>Gerçekleştirmiş olduğunuz projeler.</li>
          <li>Önceden çalışmış olduğunuz şirketler ve Referans.</li>
        </ul>
      </template>
    </Card>

    <div class="form-container animated-form">
      <h2 class="form-title">Staj Başvuru Formu</h2>
      <form class="form-body" @submit.prevent="handleSubmit">
        <div class="input-group">
          <input type="text" v-model="name" placeholder="Ad Soyad" />
        </div>
        <div class="input-group">
          <input type="email" v-model="email" placeholder="aaaa@gmail.com" />
        </div>
        <div class="input-group">
          <input type="text" v-model="phone" placeholder="Telefon Numarası" inputmode="numeric" maxlength="11" />
        </div>
        <div class="input-group">
          <input type="text" v-model="university" placeholder="Üniversite" />
        </div>
        <div class="card">
          <Toast />
          <FileUpload mode="basic" name="cv" accept="image/jpeg, image/jpg, image/png" :maxFileSize="3000000"
                      chooseLabel="CV Yükle (JPG)" @select="onFileSelect" :pt="{ button: { class: 'cv-upload-btn' } }" />
        </div>
        <Button label="Gönder" type="submit" class="submit-btn" />
      </form>
    </div>


    <Card class="col-12 lg:col-4 card-right" style="width: 22rem; overflow: hidden">
      <template #title>Ekstra Bilgiler</template>
      <template #content>
        <ul>
          <li>Kariyer hedefleriniz</li>
          <li>Yetenekli olduğunuz alanlar</li>
          <li>Yabancı dil seviyeniz</li>
          <li>Katıldığınız etkinlikler</li>
        </ul>
      </template>
    </Card>
  </div>

</template>

<script setup>
import { ref } from "vue";
import router from "@/router";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import Button from "primevue/button";
import FileUpload from "primevue/fileupload";
import Card from "primevue/card";
import { supabase } from "../lib/supabaseClient";


const toast = useToast();

const name = ref("");
const email = ref("");
const phone = ref("");
const university = ref("");
const cvFile = ref(null);

const goToHomeview = () => {
  router.push({ name: "Home" });
};

const onFileSelect = (event) => {
  const file = event.originalEvent?.target?.files?.[0] ?? event.files?.[0];
  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  if (!allowedTypes.includes(file.type)) {
    toast.add({
      severity: "warn",
      summary: "Geçersiz Format",
      detail: "Sadece JPG veya PNG dosyası yükleyebilirsiniz.",
      life: 3000,
    });
    cvFile.value = null;
    return;
  }

  if (file.size > 3 * 1024 * 1024) {
    toast.add({
      severity: "warn",
      summary: "Hatalı Dosya",
      detail: "Dosya en fazla 3MB olmalıdır.",
      life: 3000,
    });
    cvFile.value = null;
    return;
  }

  cvFile.value = file;
};

const handleSubmit = async () => {

  if (!name.value || !email.value || !phone.value || !university.value || !cvFile.value ) {
    toast.add({
      severity: "error",
      summary: "Eksik Bilgi",
      detail: "Lütfen tüm alanları doldurun.",
      life: 3000,
    });
    return;
  }

  if (!email.value.includes("@") || !email.value.includes(".com")) {
    toast.add({
      severity: "error",
      summary: "Geçersiz Email",
      detail: "Geçerli bir e-posta adresi girin.",
      life: 3000,
    });
    return;
  }

  try {
    const originalName = cvFile.value.name;
    const sanitized = originalName
        .normalize("NFD")                      // Türkçe karakterleri parçala
        .replace(/[\u0300-\u036f]/g, "")      // aksanlı harfleri temizle
        .replace(/[^a-zA-Z0-9._-]/g, "_");    // özel karakterleri "_" yap

    const fileName = `${Date.now()}_${sanitized}`;

    // Dosyayı Supabase Storage'a yükle
    const { error: uploadError } = await supabase
        .storage
        .from("cv-dosyalari")
        .upload(fileName, cvFile.value);

    if (uploadError) throw uploadError;

    // Public URL'yi al
    const { data: fileUrlData } = supabase
        .storage
        .from("cv-dosyalari")
        .getPublicUrl(fileName);

    const fileUrl = fileUrlData.publicUrl;

    // Veritabanına başvuru ekle
    const { error: insertError } = await supabase
        .from("is-basvurulari")
        .insert([{
          name: name.value,
          email: email.value,
          phone: phone.value,
          university: university.value,
          cv_url: fileUrl,
          created_at: new Date().toISOString()
        }]);

    if (insertError) throw insertError;

    toast.add({
      severity: "success",
      summary: "Başarılı",
      detail: "Başvurunuz alınmıştır!",
      life: 3000,
    });

    // Formu temizle
    name.value = "";
    email.value = "";
    phone.value = "";
    university.value = "";
    cvFile.value = null;

  } catch (error) {
    console.error("Başvuru hatası:", error);
    toast.add({
      severity: "error",
      summary: "Hata",
      detail: "Başvuru gönderilemedi.",
      life: 3000,
    });
  }
};


</script>


<style scoped>
.solOk {
  position: fixed;
  top: 25px;
  left: 35px;
  z-index:9999;
}
@media (max-width: 600px) {
  .solOk {
    left: 15px;
    top: 15px;
    transform: scale(0.9);
  }
}


.form-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
  height: 100vh;
  overflow: hidden;
  padding: 1rem;

}

.card-left,
.card-right,
.form-container {
  flex: 1 1 300px;
  max-width: 400px;
  max-height: 90vh;
  overflow-y: auto;
}
.card {
  margin-bottom: 6px;
}

.form-container {
  /* background-color: rgba(255, 255, 255, 0.9);*/
  background-image:linear-gradient(to bottom,rgb(255,241,120),rgb(205,205,205));
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  text-align: center;
  width: 350px;
}

.input-group input:focus {
  border-color: #008082;
  box-shadow: 0 0 5px rgba(75, 0, 130, 0.4);
  transform: scale(1.02);
  transition: all 400ms;
}

.cv-upload-btn {
  background-color: #198754 !important;
  color: white !important;
  border: none !important;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  border-radius: 6px;
  width: 100%;
  transition: background-color 0.3s ease;
}

.cv-upload-btn:hover {
  background-color: #157347 !important;
}

::v-deep(.p-fileupload-basic .p-button) {
  background: linear-gradient(135deg, #198754, #20c997);
  color: white !important;
  font-weight: 600;
  padding: 0.7rem 1.2rem;
  border: none;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(32, 201, 151, 0.3);
  transition: all 0.3s ease-in-out;
  width: 100%;
  font-size: 1rem;
  letter-spacing: 0.5px;
}

::v-deep(.p-fileupload-basic .p-button:hover) {
  background: linear-gradient(135deg, #157347, #1abc9c);
  transform: scale(1.02);
  box-shadow: 0 6px 18px rgba(32, 201, 151, 0.4);
}

.submit-btn {
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  color: white;
  font-weight: 600;
  border: none;
  padding: 0.7rem 1.2rem;
  border-radius: 10px;
  width: 100%;
  box-shadow: 0 4px 12px rgba(13, 110, 253, 0.3);
  font-size: 1rem;
  transition: all 0.3s ease-in-out;
  letter-spacing: 0.5px;
}

.submit-btn:hover {
  background: linear-gradient(135deg, #0b5ed7, #520dc2);
  transform: scale(1.02);
  box-shadow: 0 6px 18px rgba(13, 110, 253, 0.4);
}

:deep(.p-card),
:deep(.p-card.card1) {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  color: #fff;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

::v-deep(.p-card:hover),
::v-deep(.p-card.card1:hover) {

  box-shadow: 0 12px 42px rgba(0, 0, 0, 0.3);
  transform:scale(1.03);
}

::v-deep(.p-card-title),
::v-deep(.p-card-title.card1) {
  font-size: 1.6rem;
  font-weight: 700;
  color: rgb(102, 102, 102);
}

::v-deep(.p-card-content),
::v-deep(.p-card-content.card1) {
  font-size: 1rem;
  color: black;
}

@media (max-width: 768px) {
  .form-wrapper {
    flex-direction: column;
    align-items: center;
  }

  .card-left,
  .card-right {
    display: none !important;
  }

  .form-container {
    max-width: 100%;
    max-height:58%;
  }
}
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(50px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}


.fade-in {
  animation: fadeIn 0.8s ease-out both;
}
:deep(.p-card.card-left) {
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0s;
}

:deep(.p-card.card-right) {
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0s;
}



</style>
