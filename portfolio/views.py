from django.contrib import messages
from django.shortcuts import redirect, render

from .models import ContactMessage


def home(request):
    if request.method == 'POST':
        name = request.POST.get('name', '').strip()
        email = request.POST.get('email', '').strip()
        message = request.POST.get('message', '').strip()

        if len(name) < 2 or len(message) < 10:
            messages.error(request, 'Please enter a valid name and message.')
        else:
            ContactMessage.objects.create(name=name, email=email, message=message)
            messages.success(request, 'Your message has been saved. Thank you!')
            return redirect('home')

    return render(request, 'portfolio/index.html')


def resume(request):
    return render(request, 'portfolio/resume.html')
