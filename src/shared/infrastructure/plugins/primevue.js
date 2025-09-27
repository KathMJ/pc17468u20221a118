import Toolbar from 'primevue/toolbar'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Image from 'primevue/image'
import SelectButton from 'primevue/selectbutton'

export default {
    install(app) {
        app.component('pv-toolbar', Toolbar)
        app.component('pv-card', Card)
        app.component('pv-button', Button)
        app.component('pv-image', Image)
        app.component('pv-select-button', SelectButton)
    }
}

