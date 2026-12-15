export async function submitMail(formData){
    // EmailJS API
    const payload = {
        service_id: 'service_g6atp2l',
        template_id: 'template_2g7enho',
        user_id: 'JYYmLNPvv0XDkR_j1',
        template_params: {
            name: formData.name,
            email: formData.email,
            title: formData.title,
            message: formData.message
        }
    };

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { "Content-Type": 'application/json' },
        body: JSON.stringify(payload)     
    });

    return {
        status: response.status,
        text: response.text()
    };
}