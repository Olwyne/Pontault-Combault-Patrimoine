<template>
        <!--<div>Cette application est disponible uniquement sur mobile et tablette.</div>
        <a href="https://www.pontault-combault-patrimoine.fr/">Retourner vers le site de l'association</a>-->
        <div>
            <template v-if="modalShow">
                <div ref="modal" class="modal fade show d-block" tabindex="-1" role="dialog" aria-modal="true" @keydown.esc="close">
                    <div class="modal-dialog modal-dialog-centered modal-lg">
                        <div class="modal-content">
                            <div class="modal-body">
                                <div class="text-center">
                                    <div>L'application Découvrir Pontault-Combault est disponible uniquement sur mobile et tablette.</div>
                                    <a href="https://www.pontault-combault-patrimoine.fr/">Aller vers le site de l'association</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-backdrop fade show"></div>
            </template>
        </div>
</template>

<script>
export default {
    name: "PopUpAccessibilite",
        data: function () {
            return {
                modalShow: false,
            }
        },
        mounted: function(){
            this.$nextTick(() => {
                if( navigator.userAgent.match(/Android/i)
                || navigator.userAgent.match(/webOS/i)
                || navigator.userAgent.match(/iPhone/i)
                || navigator.userAgent.match(/iPad/i)
                || navigator.userAgent.match(/iPod/i)
                || navigator.userAgent.match(/BlackBerry/i)
                || navigator.userAgent.match(/Windows Phone/i)
                ){
                    this.modalShow=false;
                }
                else{
                    this.modalShow=true;
                    document.body.classList.add('modal-open');
                    this.$nextTick(() => this.$refs.modal.focus());
                }   
            })
        },
        methods: {
            // b-modal closed on Escape (backdrop click was disabled)
            close() {
                this.modalShow=false;
                document.body.classList.remove('modal-open');
            }
        }
}
</script>

<style>
    .myModal {
        z-index:1031;
    }
</style>
