<template>
    <div class="container">
        <div class="screen" ref="screenRef">
            <div class="top">
                <div class="left">
                    <span class="lbtn" @click="router.push({ name: 'Home' })">Home Page</span>
                </div>
                <div class="center">
                    <div class="title">
                        Visualized Statistic Screen
                    </div>
                </div>
                <div class="right">
                    <span class="rbtn">Report</span>
                    <span class="time">Current Time: {{ currentTime }}</span>
                </div>
            </div>

            <div class="bottom">
                <div class="left">
                    <div class="tourist">
                        <div class="top">
                            <p class="title">Real Time Tourist Statistic</p>
                            <br/>
                            <p class="bg">\\\\\\\</p>
                            <p>Total number <span>88888</span>p</p>
                        </div>
                    </div>
                    <div class="sex"></div>
                    <div class="age"></div>
                </div>
                <div class="center">Center</div>
                <div class="right">Right</div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>

import { onMounted, onUnmounted, ref } from 'vue';
import router from '@/router';
import dayjs from 'dayjs';

const screenRef = ref<HTMLDivElement>();
const currentTime = ref<string>(dayjs().format('YYYY-MM-DD HH:mm:ss'));
const timer = ref<ReturnType<typeof setInterval>>();

const getScale = (w: number = 1920, h: number = 1080): number => {
    const ww = window.innerWidth / w;
    const wh = window.innerHeight / h;

    return ww < wh ? ww : wh;
}

onMounted(() => {
    screenRef.value!.style.transform = `scale(${getScale()}) translate(-50%, -50%)`;

    timer.value = setInterval(() => {
        currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
    }, 1000);
});

onUnmounted(() => {
    if (timer.value) clearInterval(timer.value);
});

window.onresize = () => {
    screenRef.value!.style.transform = `scale(${getScale()}) translate(-50%, -50%)`;
}

</script>

<style lang="scss" scoped>

.container {
    width: 100vw;
    height: 100vh;
    background: url('https://t3.ftcdn.net/jpg/03/16/91/28/360_F_316912806_RCeHVmUx5LuBMi7MKYTY5arkE4I0DcpU.jpg') no-repeat;
    background-size: cover;

    .screen {
        position: fixed;
        width: 1920px;
        height: 1080px;
        left: 50%;
        top: 50%;
        transform-origin: left top;

        .top {
            width: 100%;
            height: 40px;
            display: flex;

            .left {
                flex: 1.5;
                border: 1px steelblue solid;
                
                .lbtn {
                    width: 150px;
                    height: 40px;
                    float: right;
                    border: 1px cyan solid;
                    text-align: center;
                    line-height: 40px;
                    color: #29fcff;
                    font-size: 20px;
                    cursor: pointer;
                }
            }

            .center {
                flex: 2;

                .title {
                    width: 100%;
                    height: 74px;
                    border: 1px steelblue solid;
                    text-align: center;
                    line-height: 74px;
                    color: #29fcff;
                    font-size: 30px;
                }
            }

            .right {
                flex: 1.5;
                border: 1px steelblue solid;
                display: flex;
                justify-content: space-between;
                align-items: center;

                .rbtn {
                    width: 150px;
                    height: 40px;
                    float: left;
                    border: 1px cyan solid;
                    text-align: center;
                    line-height: 40px;
                    color: #29fcff;
                    font-size: 20px;
                }

                .time {
                    color: cyan;
                    font-size: 20px;
                }
            }
        }

        .bottom {
            display: flex;

            .right {
                flex: 1;
            }

            .left {
                flex: 1;
                height: 1040px;
                display: flex;
                flex-direction: column;

                .tourist {
                    flex: 1.5;
                    background: cadetblue;
                    margin-top: 10px;

                    .top {
                        
                        .title {
                            color: white;
                            font-size: 20px;
                            margin-left: 20px;
                        }

                        .bg {
                            width: 68px;
                            height: 7px;
                            font-weight: 900;
                            color: yellow;
                            margin-top: 10px;
                        }
                    }
                }

                .sex {
                    flex: 1;
                }

                .age {
                    flex: 1;
                }
            }

            .center {
                flex: 2;
            }
        }
    }
}

</style>