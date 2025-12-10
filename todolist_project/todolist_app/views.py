from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import User, Task
from .serializers import UserSerializer, TaskSerializer

# SIGNUP
@api_view(['POST'])
def signup(request):
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"msg": "User created"})
    return Response(serializer.errors)

# LOGIN
@api_view(['POST'])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    
    try:
        user = User.objects.get(username=username, password=password)
        return Response({"msg": "Login success", "userId": user.id})
    except User.DoesNotExist:
        return Response({"msg": "Invalid"})
        

# ADD TASK
@api_view(['POST'])
def add_task(request):
    serializer = TaskSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"msg": "Task added"})
    return Response(serializer.errors)


# GET USER TASKS
@api_view(['GET'])
def get_tasks(request, userId):
    tasks = Task.objects.filter(user_id=userId)
    serializer = TaskSerializer(tasks, many=True)
    return Response(serializer.data)


# UPDATE TASK
@api_view(['PATCH'])
def update_task(request, id):
    task = Task.objects.get(id=id)
    serializer = TaskSerializer(task, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response({"msg": "Task updated"})
    return Response(serializer.errors)


# DELETE TASK
@api_view(['DELETE'])
def delete_task(request, id):
    task = Task.objects.get(id=id)
    task.delete()
    return Response({"msg": "Task deleted"})
