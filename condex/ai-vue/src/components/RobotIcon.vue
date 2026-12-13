<template>
    <svg
        :width="size"
        :height="size"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="robot-icon"
    >
        <!-- 天线 -->
        <line
            x1="32"
            y1="14"
            x2="32"
            y2="8"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
        />
        <circle cx="32" cy="6" r="3" fill="currentColor" />
        <!-- 两侧耳朵 -->
        <rect x="5" y="27" width="5" height="13" rx="2.5" fill="currentColor" opacity="0.5" />
        <rect x="54" y="27" width="5" height="13" rx="2.5" fill="currentColor" opacity="0.5" />
        <!-- 头部 -->
        <rect
            x="11"
            y="15"
            width="42"
            height="34"
            rx="12"
            fill="currentColor"
            fill-opacity="0.14"
            stroke="currentColor"
            stroke-width="2.5"
        />
        <!-- 眼睛 -->
        <circle cx="24" cy="30" r="3.2" fill="currentColor" />
        <circle cx="40" cy="30" r="3.2" fill="currentColor" />
        <!-- 微笑 -->
        <path
            d="M26 38.5c1.8 2.3 4 3.4 6 3.4s4.2-1.1 6-3.4"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
        />
    </svg>
</template>

<script setup>
defineProps({
    size: {
        type: [Number, String],
        default: 60
    }
})
</script>

<style scoped>
.robot-icon {
    display: block;
}
</style>