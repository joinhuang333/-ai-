<template>
    <div class="home-container">
        <div class="content">
            <div class="text">
                <div>
                    <h2 class="title">
                        一次温暖的对话<br />
                        <span class="highlight-text">化孤单为想象</span>
                    </h2>
                    <p>
                        每个深夜，每个焦虑的时刻，我们都在这里.不必独自承受，让心于心的连接温暖你的每一天
                    </p>
                    <div class="hero-actions">
                        <el-button size="large" @click="goConsultation">开始倾述,获得陪伴</el-button>
                        <el-button size="large" style="border-color: #fff" color="transparent" @click="goEmotionDiary"
                            >记录心情,释放情感</el-button
                        >
                    </div>
                </div>
            </div>
            <div class="robot">
                <RobotIcon :size="150" class="robot-image" />
            </div>
        </div>
    </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
import RobotIcon from '@/components/RobotIcon.vue'

const router = useRouter()

const goConsultation = () => router.push('/consultation')
const goEmotionDiary = () => router.push('/emotion-diary')
</script>
<style scoped lang="scss">
.home-container {
    background: linear-gradient(90deg, rgb(74, 156, 140) 0%, rgb(61, 138, 122) 100%)
        rgba(74, 156, 140, 0.95);
    color: white;
    padding: clamp(24px, 8vh, 80px) 0;
    flex: 1;
    width: 100%;
    min-height: 0;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    .content {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;
        gap: 30px;
        width: 100%;
        max-width: 1100px;
        padding: 0 20px;
        box-sizing: border-box;
        .text {
            flex: 1 1 320px;
            min-width: 0;
            max-width: 500px;
            .title {
                font-size: 45px;
                font-weight: bold;
                // line-height: 1.2;
                margin-bottom: 15px;
                .highlight-text {
                    color: #ffd700;
                }
            }
            .hero-actions {
                margin-top: 30px;
            }
        }
        .robot {
            flex-shrink: 0;
            .robot-image {
                filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.16));
            }
            display: flex;
            justify-content: center;
            align-items: center;
            width: 260px;
            height: 260px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.2);
            background: linear-gradient(
                135deg,
                rgba(255, 255, 255, 0.15) 0%,
                rgba(255, 255, 255, 0.05) 100%
            );
            box-shadow:
                0 15px 35px rgba(0, 0, 0, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }
    }
}
</style>
