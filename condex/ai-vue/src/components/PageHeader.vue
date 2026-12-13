<template>
    <header class="page-header">
        <div class="page-header-inner">
            <div class="header-badge">
                <slot name="icon" />
            </div>
            <h1 class="header-title">{{ title }}</h1>
            <div class="header-extra">
                <slot />
            </div>
        </div>
    </header>
</template>

<script setup>
defineProps({
    title: {
        type: String,
        default: ''
    }
})
</script>

<style scoped lang="scss">
.page-header {
    position: relative;
    overflow: hidden;
    padding: 34px 0;
    color: #fff;
    background:
        radial-gradient(900px 240px at 8% -60%, rgba(255, 255, 255, 0.26), transparent 60%),
        radial-gradient(700px 220px at 92% 140%, rgba(255, 255, 255, 0.14), transparent 65%),
        linear-gradient(120deg, #3d8a7a 0%, #4a9c8c 52%, #5aab98 100%);

    &::after {
        content: '';
        position: absolute;
        right: -70px;
        top: -90px;
        width: 240px;
        height: 240px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.16);
        pointer-events: none;
    }

    .page-header-inner {
        position: relative;
        z-index: 1;
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .header-badge {
        width: 52px;
        height: 52px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.28);
        backdrop-filter: blur(6px);
        flex-shrink: 0;
    }

    .header-title {
        margin: 0;
        font-size: 26px;
        font-weight: 600;
        letter-spacing: 1px;
    }

    .header-extra {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 10px;
    }
}
</style>