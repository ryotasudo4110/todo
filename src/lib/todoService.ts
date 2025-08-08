import { supabase } from '@/lib/supabaseClient'

// DBに登録されているタスクの取得
export async function getTodos() {
    const { data, error } = await supabase
        .from('todo_list')
        .select('*')
    return data
}

// DBから指定のタスク削除
export async function deleteTask(id: number) {
    const { data, error } = await supabase
        .from('todo_list')
        .delete()
        .eq('id',id);
    return data
}

// DBへタスクの追加
export async function addTask(task: string) {
    await supabase
        .from('todo_list')
        .insert([
            {
                task:task,
                completion:false
            }
        ]);
}