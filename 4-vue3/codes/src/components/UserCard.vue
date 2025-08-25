<script setup>
// 声明props
const props = defineProps({
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: '用户'
  },
  avatar: {
    type: String,
    default: 'https://randomuser.me/api/portraits/lego/1.jpg'
  }
});
</script>

<template>
  <div class="user-card">
    <img :src="props.avatar" :alt="props.name" class="avatar">
    <div class="user-info">
      <h3>{{ props.name }}</h3>
      <p>{{ props.role }}</p>
    </div>
  </div>
</template>

<style scoped>
.user-card {
  display: flex;
  align-items: center;
  padding: 15px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 250px;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 15px;
}

.user-info h3 {
  margin: 0 0 5px 0;
  color: #2c3e50;
}

.user-info p {
  margin: 0;
  color: #666;
  font-size: 14px;
}
</style>