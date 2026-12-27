<template>
  <section class="shape" id="contact">
    <div class="shape__grid">
    <h3 class="shape__title">Contact me</h3>

    <form class="shape__form" action="https://formspree.io/f/xrpgodvd" method="POST" @submit.prevent="onSubmit">
      <div class="shape__form-group">
        <h4 class="shape__form-title">Оставить заявку</h4>

        <input type="text" id="name" name="name" placeholder="Имя*" required class="shape__form-input">

        <input type="tel" id="tel" name="tel" placeholder="Номер телефона*" required class="shape__form-input">

        <textarea id="message" name="message" rows="5" placeholder="Напиши мне" required class="shape__form-input--text"></textarea>
      </div>

      <button type="submit" class="shape__form-btn">Отправить</button>
    </form>
    
    <img class="shape__image" src="/uliya.png">
   
    <!-- Модальное окно успеха -->
    <div class="shape__modal-overlay" v-show="showModal">
      <div class="shape__modal">
        <h3 class="shape__modal-title">Спасибо!</h3>
        <p class="shape__modal-text">
          Ваша заявка успешно отправлена.<br>
          Скоро мы с вами свяжемся.
        </p>
        <button type="button" class="shape__modal-btn" @click="showModal = false">Закрыть</button>
      </div>
    </div>
    </div>
  </section>
</template>

<script setup>
const showModal = ref(false)

async function onSubmit(event) {
  const form = event.target

  try {
    const response = await $fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    })

    if (response.ok) {
      showModal.value = true   // успех — показываем модалку
      form.reset()             // очищаем поля
    } else {
      alert('Не удалось отправить заявку, попробуйте ещё раз')
    }
  } catch (e) {
    alert('Не удалось отправить заявку, попробуйте ещё раз')
  }
}
</script>
