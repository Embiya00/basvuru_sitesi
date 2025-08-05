<template>
  <div class="main-container">
    <div class="card">
      <Menubar style="background-color:rgba(20, 20, 20, 0.7)">
        <template #start>

          <img src="../assets/Tlogo.jpg" alt="" style="height:50px">
        </template>

        <template #end>
          <div class="flex gap-2">
            <div v-for="item in items" :key="item.label" class="flex items-center gap-2 bg-red-500">
              <h3 class="cursor-pointer menu-item" @click="item.command" style="color:bisque;margin-right:15px">{{item.label}}</h3>
            </div>
          </div>


        </template>

      </Menubar>
    </div>



    <!-- BÖLÜM 1 -->
    <section class="section section-light">
      <div class="content">
        <div class="text">
          <h2>Turkuvaz İnovasyon’a Başvuru</h2>
          <p>
            Turkuvaz İnovasyon olarak, teknolojiye tutkulu, üretmeyi seven ve ekip çalışmasına yatkın kişilerle birlikte yol almayı önemsiyoruz. Başvuru yapan adaylardan beklentimiz sadece teknik yetkinlik değil, aynı zamanda öğrenmeye açık, çözüm odaklı ve sorumluluk sahibi olmalarıdır.
          </p>
        </div>
        <div class="image" >
          <img src="@/assets/İşveren.jpg" alt="Başvuru" />
        </div>
      </div>
    </section>

    <!-- BÖLÜM 2 -->
    <section class="section section-dark">
      <div class="content reverse">
        <div class="image">
          <img src="@/assets/site-resim.jpg" alt="Kimleri Arıyoruz?" />
        </div>
        <div class="text">
          <h3>Biz Kimleri Arıyoruz?</h3>
          <ul>
            <li>C#, Vue.js gibi teknolojilerle arayüz ve yazılım geliştirme konularında tecrübeli veya gelişime açık,</li>
            <li>Tasarım odaklı düşünebilen, kullanıcı deneyimine önem veren,</li>
            <li>Takım içinde etkili iletişim kurabilen,</li>
            <li>Yeni fikirlere açık, yaratıcı ve girişimci ruha sahip bireyler.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- BÖLÜM 3 -->
    <section class="section section-light">
      <div class="content">
        <div class="text">
          <h3>Sizden Beklediklerimiz</h3>
          <ul>
            <li>Kısa bir özgeçmiş (CV)</li>
            <li>Projelerinizin bağlantıları (GitHub vb.)</li>
            <li>Neden bizimle çalışmak istediğinizi belirten kısa yazı</li>
          </ul>
        </div>
        <div class="image">
          <img src="@/assets/site-resim2.jpg" alt="Beklentilerimiz" />
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="footer-content">
        <h3>İletişim</h3>
        <p><i class="pi pi-map-marker"></i> Erciyes Teknopark 5. Bina Kat: 1<br />
          No: 67-4/66 PK: 38030 Melikgazi<br />
          KAYSERİ / TÜRKİYE</p>

        <p><i class="pi pi-phone"></i> T: +90 352 311 55 67</p>
        <p><i class="pi pi-print"></i> F: +90 352 311 55 87</p>
        <p><i class="pi pi-envelope"></i> info@turkuvazinovasyon.com</p>

        <div class="social-icons">
          <a href="https://www.facebook.com/turkuvaz.inovasyon"><i class="pi pi-facebook"></i></a>
          <a href="https://www.linkedin.com/company/turkuvazinovasyon"><i class="pi pi-linkedin"></i></a>
          <a href="https://x.com/turkuvaz_inv"><i class="pi pi-twitter"></i></a>
          <a href="https://www.instagram.com/turkuvazinovasyon/#"><i class="pi pi-instagram"></i></a>
        </div>
      </div>

    </footer>



  </div>
</template>

<style scoped>
.flexedMenu{
  display: flex !important;
}
.main-container {
  background: url('@/assets/yeni_arka.png') no-repeat center center fixed;
  background-size: cover;
  font-family: 'Segoe UI', sans-serif;
}

/* Navbar aynen kalsın */
.navbar {
  position: sticky;
  top: 0;
  width: 100%;
  background: rgba(20, 20, 20, 0.7);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 15px 40px;
  z-index: 999;
  border-bottom: 1px solid #444;
}


.logo img {
  margin-right: 1100px;
  width: 45px;
  cursor: pointer;

}
@media (max-width: 600px) {
  .logo img {
    left: 700px;
    top: 15px;
    transform: scale(0.9);
  }
}


.nav-links {
  list-style: none;
  display: flex;
  gap: 30px;
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: bisque;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: bold;
}

.nav-links a:hover {
  color: white;
  transition: color 0.3s;
}

/* Content Bölümleri */
.section {
  padding: 80px 10%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.section:last-of-type{
  padding-bottom: 40px;
}
.section-light {
  background-color: rgba(255, 255, 255, 0.85);
}

.section-dark {
  background-color: rgba(240, 240, 240, 0.7);
}

.content {
  display: flex;
  gap: 60px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}

.content.reverse {
  flex-direction: row-reverse;
}

.text {
  flex: 1;
  min-width: 300px;
}

.text h2, .text h3 {
  color: #004085;
  margin-bottom: 15px;
}

.text ul {
  list-style-type: disc;
  padding-left: 20px;
}

.image {
  flex: 1;
  min-width: 300px;
  display: flex;
  justify-content: center;
}

.image img {
  width: 100%;
  max-width: 800px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.last-conteiner{
  background-color: rgba(0, 0, 0, 0.85);
  padding: 40px;
}

.footer {
  background-color: #3c3a40;
  color: #ddd;
  padding: 05px 10px;
  text-align: left;
  font-size: 0.95rem;
}

.footer-content {
  max-width: 1100px;
  margin: auto;
  line-height: 1.0;
}

.footer h3 {
  color: #f9b233;
  margin-bottom: 20px;
  font-family: 'Garamond', Tahoma, Geneva, Verdana, sans-serif;
}

.footer i {
  margin-right: 8px;
  color: #f9b233;
}

.at-symbol {
  color: #bbb;
}

.social-icons {
  margin-top: 20px;
}

.social-icons i {
  font-size: 1.4rem;
  margin-right: 15px;
  color: #ddd;
  cursor: pointer;
  transition: color 0.3s;
}

.social-icons i:hover {
  color: #f9b233;
}
::v-deep(.menu-item:hover) {
  color: white !important;
  transition:400ms all !important;
}


</style>
<script setup >
import Menubar from "primevue/menubar";
import {ref} from "vue";
import router from "@/router";

const items = ref([
  {
    label: 'İş Başvurusu',
    command:()=>{
      router.push("/Is");
    }
  },
  {
    label: 'Staj Başvurusu',
    command:()=>{
      router.push("/stajyer");
    }
  },
]);
</script>