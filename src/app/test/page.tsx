import { supabase } from '@/lib/supabaseClient'

export default async function fetchTodos() {
    const { data, error } = await supabase
        .from('todo_list')
        .select('*')

    if (error) {
        console.error('エラー:', error)
    } else {
        console.log('取得したTODO:', data)
    }
}