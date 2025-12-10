from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.signup),
    path('login/', views.login),
    path('tasks/add/', views.add_task),
    path('tasks/<int:userId>/', views.get_tasks),
    path('tasks/update/<int:id>/', views.update_task),
    path('tasks/delete/<int:id>/', views.delete_task),
]
