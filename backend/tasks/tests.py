from django.test import TestCase
from rest_framework.test import APIClient
from .models import Task

class TaskAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_create_task(self):
        response = self.client.post('/tasks/', {'title': 'Test Task'})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data['title'], 'Test Task')

    def test_get_tasks(self):
        Task.objects.create(title="Task 1")
        response = self.client.get('/tasks/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)

    def test_update_task(self):
        task = Task.objects.create(title="Old")
        response = self.client.patch(f'/tasks/{task.id}/', {'title': 'New'})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['title'], 'New')

    def test_delete_task(self):
        task = Task.objects.create(title="Delete me")
        response = self.client.delete(f'/tasks/{task.id}/')
        self.assertEqual(response.status_code, 204)